import React, { useState, useEffect } from 'react';
import { Box, Typography, styled, Card, CardMedia, CircularProgress } from '@mui/material';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { MathJax, MathJaxContext } from 'better-react-mathjax';
import apiClient from '../../context/apiClient';
import TaskDifficultySelector from './TaskDifficultySelector';

const ExpandMore = styled((props) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme }) => ({
  margin: 'auto',
  transition: theme.transitions.create('transform', {
    duration: theme.transitions.duration.shortest,
  }),
  variants: [
    {
      props: ({ expand }) => !expand,
      style: {
        transform: 'rotate(0deg)',
      },
    },
    {
      props: ({ expand }) => !!expand,
      style: {
        transform: 'rotate(180deg)',
      },
    },
  ],
}));

export default function TaskReviewCard({ task, onTaskSubmit }) {
  const [expanded, setExpanded] = useState(true);
  const [blur, setBlur] = useState(true);
  const [solvedTask, setSolvedTask] = useState(null);

  const baseUrl = apiClient.defaults.baseURL;

  useEffect(() => {
    const newSolvedTask = {
      taskId: task.id,
      q: null,
      startTime: new Date().toISOString(),
      endTime: null
    };
    setSolvedTask(newSolvedTask);
  }, [task.id]);

  const handleExpandClick = () => {
    setBlur(false);
    setExpanded(!expanded);
  };

  const handleDifficultySelect = (value) => {
    setSolvedTask({
      ...solvedTask,
      q: value
    });
  };

  const handleTaskSubmit = async () => {
    const taskResponse = await apiClient.post("/solved-task/set-new", {
      ...solvedTask,
      endTime: new Date().toISOString()
    });

    onTaskSubmit();
  }

  useEffect(() => {
    if (task) {
      setExpanded(false)
    }
  }, [task]);

  if (!task) {
    return <CircularProgress />;
  }

  return (
    <MathJaxContext
      options={{
        loader: {
          load: ['[tex]/cancel', '[tex]/tagformat', '[tex]/xcolor'] // Dodajte xcolor
        },
        tex: {
          packages: { '[+]': ['cancel', 'tagformat', 'xcolor'] }, // Dodajte xcolor
          tagformat: {
            tag: (n) => `{\\tiny \\text{(${n})}}`,
          },
        },
      }}
      reset={true}
    >
      <Card sx={{ maxWidth: 680, bgcolor: 'backgroundWhite.main' }}>
        <CardHeader
          title={task.objective.subfield.field.fieldName}
          subheader={task.objective.objectiveName}
        />
        <CardContent>
          <Typography variant="body1" sx={{ color: 'textBlack.main' }}>
            <MathJax dynamic key={task.id + "taskText1"}>
              {task.taskText1}
            </MathJax>
          </Typography>
          {task.imageName && <CardMedia
            sx={{
              py: 2,
              width: '100%',  // Širina se prilagođava
              height: 'auto', // Visina se prilagođava proporcionalno
              objectFit: 'contain' // Održava proporcije slike i prikazuje je u celosti
            }}
            component="img"
            image={`${baseUrl}/image/${task.imageName}`}
            loading='lazy'
          />}
          <Typography variant="body1" sx={{ color: 'textBlack.main' }}>
            <MathJax dynamic key={task.id + "tasktext2"}>
              {task.taskText2}
            </MathJax>
          </Typography>
        </CardContent>
        <Box
          onClick={handleExpandClick}
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            py: 1, // Dodajte padding za bolji izgled
            cursor: "pointer", // Pokazivač miša za interaktivnost
            backgroundColor: expanded ? "action.hover" : "transparent", // Promjena boje prilikom proširenja
            '&:hover': {
              backgroundColor: "action.hover", // Promjena boje na hover
            },
          }}
        >
          <ExpandMoreIcon
            sx={{
              transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.3s ease', // Dodajte animaciju rotacije
            }}
          />
        </Box>
        <Collapse in={expanded} timeout="auto" unmountOnExit forceRender>
          <CardContent
            sx={{
              filter: blur ? 'blur(5px)' : 'none', // Zamuti kad nije proširen
              transition: 'filter 0.3s ease', // Dodaj smooth transition za promene
            }}>
            <Typography variant='explanationStepBody'>
              {task.explanationSteps.map((step, index) => (
                <React.Fragment key={index}>
                  {task.objective.objectiveId != 9 && task.objective.objectiveId != 24 && <Typography variant='body1' sx={{ fontWeight: 'bold' }}>{step.stepNumber}.</Typography>}
                  {step.explanation && <MathJax
                    dynamic
                    key={`${task.id}-expl-${index}`}
                  >
                    {` ${step.explanation}`}
                  </MathJax>}
                  {step.imageName &&
                    <CardMedia
                      sx={{
                        py: 2,
                        width: step.imageName.startsWith('triangle') ? '40%' : '100%',  // Širina se prilagođava
                        height: 'auto', // Visina se prilagođava proporcionalno
                        objectFit: 'contain', // Održava proporcije slike i prikazuje je u celosti
                        mx: 'auto'
                      }}
                      component="img"
                      image={`${baseUrl}/image/${(step.imageName)}`}
                      loading='lazy'
                    />
                  }
                  <Box sx={{ height: '16px' }} />
                </React.Fragment>
              ))}
            </Typography>
            {blur &&
              <MathJax key={`${task.id}-solution`}>
                {`\\(\\textcolor{red}{a} \\cancel{2} \\boldsymbol{y}\\)`}
              </MathJax>
            }
            {task.solution && <MathJax>
              {task.solution}
            </MathJax>}
            <TaskDifficultySelector onDifficultySelect={handleDifficultySelect} onHandleTaskSubmit={handleTaskSubmit} />
          </CardContent>
        </Collapse>
      </Card>
    </MathJaxContext>
  );
}