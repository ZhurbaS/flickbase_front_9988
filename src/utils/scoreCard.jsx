import {
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Divider,
  Chip,
} from '@mui/material';
import MovieIcon from '@mui/icons-material/Movie';
import PersonIcon from '@mui/icons-material/Person';
import StarIcon from '@mui/icons-material/Star';

const ScoreCard = ({ current }) => {
  return (
    <>
      <hr />
      <List className="scorecard">
        {/* Секція оцінки */}
        <ListItem>
          <ListItemAvatar>
            <Avatar>
              <StarIcon />
            </Avatar>
          </ListItemAvatar>
          <ListItemText
            primary="Наша оцінка"
            secondary={current.score}
            className="rating"
          />
        </ListItem>

        <Divider variant="inset" component="li" />

        {/* Секція акторів */}
        <ListItem>
          <ListItemAvatar>
            <Avatar>
              <PersonIcon />
            </Avatar>
          </ListItemAvatar>
          <div>
            {current.actors.map((item, index) => (
              <Chip
                key={`${item + index}`}
                label={item}
                clickable
                color="primary"
                className="chip"
              />
            ))}
          </div>
        </ListItem>

        <Divider variant="inset" component="li" />

        {/* Секція режисера */}
        <ListItem>
          <ListItemAvatar>
            <Avatar>
              <MovieIcon />
            </Avatar>
          </ListItemAvatar>
          <ListItemText primary="Режисер" secondary={current.director} />
        </ListItem>
      </List>
    </>
  );
};

export default ScoreCard;
