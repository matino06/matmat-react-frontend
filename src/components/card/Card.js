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
  const [expanded, setExpanded] = useState(false);
  const [task, setTask] = useState(null);

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  useEffect(() => {
    const getTask = async () => {
      const taskResponse = await apiClient.get("/task/get-by-id/1");
      setTask(taskResponse.data);
      console.log(taskResponse.data)
    }

    getTask();
  }, [])

  if (!task) {
    return <CircularProgress />;
  }

  return (
    <MathJaxContext>
      <Card sx={{ maxWidth: 550, bgcolor: 'backgroundWhite.main' }}>
        <CardHeader
          title={task.objective.subfield.field.fieldName}
          subheader={task.objective.objectiveName}
        />
        <CardContent>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            <MathJax dynamic>
              {task.taskText1}
            </MathJax>
          </Typography>
          <CardMedia
            sx={{ py: 2, }}
            component="img"
            height="320"
            image={`http://localhost:8080/api/image/${task.imageName}`}
            alt="Plot"
            loading='lazy'
          />
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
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
          <CardContent>
            <MathJax>{`1. Primjećujemo da u \\(x = 2\\pi\\) funkcija poprima vrijednost \\(0\\).`}</MathJax>
            <Box sx={{ height: '16px' }} />
            <MathJax>{`2. Postavljamo jednađbu \\( 2sin(B2\\pi) = 0.\\)`}</MathJax>
            <Box sx={{ height: '16px' }} />
            <MathJax>{`3. Riješiti jednađbu ili ubaciti u kalkulator.`}</MathJax>
            <Box sx={{ height: '16px' }} />
            <MathJax>{task.solution}</MathJax>
            <TaskDifficultySelector />
          </CardContent>
        </Collapse>
      </Card>
    </MathJaxContext>
  );
}
