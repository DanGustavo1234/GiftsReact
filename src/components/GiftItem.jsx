
import propTypes from 'prop-types'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';


export const GiftItem = ({image}) => {
  return (
    <>
      <Card  sx={{
        width: 343,
        maxWidth: "100%",
        borderRadius: "12px",
        padding: 1.5,
        margin: 1.5,
        boxShadow: "0px 14px 80px rgba(34, 35, 58, 0.2)",
      }} >
      <CardMedia
        image={image.url}
        sx={{
          borderRadius: "6px",
          width: "100%",
          height: 0,
          paddingBottom: "min(75%, 240px)",
          backgroundColor: "rgba(0,0,0,0.08)",
        }}
      />
       <CardContent>
        <Typography gutterBottom variant="h6" component="div">
          {image.title}
        </Typography>
      </CardContent>
        </Card>
    </>
  )
}


GiftItem.propTypes = {
    image:propTypes.object.isRequired
    }
