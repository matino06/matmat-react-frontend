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
  marginLeft: 'auto',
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

export default function TaskReviewCard() {
  const [expanded, setExpanded] = useState(true);
  const [blur, setBlur] = useState(true);
  const [task, setTask] = useState(null);
  const [explanationSteps, setExplanationSteps] = useState([]);

  const handleExpandClick = () => {
    setBlur(false);
    setExpanded(!expanded);
  };

  useEffect(() => {
    const getTask = async () => {
      const taskResponse = await apiClient.get("/task/get-by-id/130");
      setTask(taskResponse.data);
      console.log(taskResponse.data)
      setExplanationSteps(
        taskResponse.data.explanationSteps.sort((a, b) => a.stepNumber - b.stepNumber
        ));
    }

    getTask();
  }, [])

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
        loader: { load: ['[tex]/cancel', '[tex]/tagformat'] },
        tex: {
          packages: { '[+]': ['cancel', 'tagformat'] },
          tagformat: {
            tag: (n) => `{\\tiny \\text{(${n})}}`, // Ovdje koristimo \\tiny unutar {{}}
          },
        },
      }}
    >
      <Card sx={{ maxWidth: 680, bgcolor: 'backgroundWhite.main' }}>
        <CardHeader
          title={task.objective.subfield.field.fieldName}
          subheader={task.objective.objectiveName}
        />
        <CardContent>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            <MathJax dynamic>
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
            image={`http://localhost:8080/api/image/${task.imageName}`}
            loading='lazy'
          />}
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            <MathJax dynamic>
              {task.taskText2}
            </MathJax>
          </Typography>
        </CardContent>
        <CardActions disableSpacing>
          <ExpandMore
            expand={expanded}
            onClick={handleExpandClick}
            aria-expanded={expanded}
            aria-label="show more"
          >
            <ExpandMoreIcon />
          </ExpandMore>
        </CardActions>
        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <CardContent
            sx={{
              filter: blur ? 'blur(5px)' : 'none', // Zamuti kad nije proširen
              transition: 'filter 0.3s ease', // Dodaj smooth transition za promene
            }}>
            {task.explanationSteps.map((step, index) => (
              <React.Fragment key={index}>
                {task.objective.objectiveId != 9 && <Typography variant='subtitle1' sx={{ fontWeight: 'bold' }}>{step.stepNumber}.</Typography>}
                <MathJax key={task ? task.taskId : ''} dynamic>{` ${step.explanation}`}</MathJax>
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
                    image={`http://localhost:8080/api/image/${step.imageName}`}
                    loading='lazy'
                  />
                }
                <Box sx={{ height: '16px' }} />
              </React.Fragment>
            ))}
            <MathJax>{task.solution}</MathJax>
            <TaskDifficultySelector />
          </CardContent>
        </Collapse>
      </Card>
    </MathJaxContext>
  );
}
