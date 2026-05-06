import { useEffect, useState } from "react";
import axios from "axios";

import {
  Container,
  Card,
  CardContent,
  Typography,
  Grid,
  Select,
  MenuItem,
  FormControl,
  InputLabel
} from "@mui/material";

function App() {

  const [notifications, setNotifications] = useState([]);
  const [type, setType] = useState("");
  const [limit, setLimit] = useState(10);
  const [viewed, setViewed] = useState([]);

  // FETCH NOTIFICATIONS
  const fetchNotifications = async () => {

    try {

      let url =
        `http://20.207.122.201/evaluation-service/notifications?page=1&limit=${limit}`;

      // FILTER
      if (type) {
        url += `&notification_type=${type}`;
      }

      const response = await axios.get(url);

      setNotifications(response.data.notifications);

    }catch (error) {

  console.log(error);

  // FALLBACK DATA

  setNotifications([
    {
      ID: "1",
      Type: "Placement",
      Message: "Google Hiring Drive",
      Timestamp: "2026-04-22 17:51:18"
    },
    {
      ID: "2",
      Type: "Result",
      Message: "Mid Sem Results Published",
      Timestamp: "2026-04-22 17:51:30"
    },
    {
      ID: "3",
      Type: "Event",
      Message: "Tech Fest Registration Open",
      Timestamp: "2026-04-22 17:50:06"
    }
  ]);
}
  };

  // LOAD DATA
  useEffect(() => {
    fetchNotifications();
  }, [type, limit]);

  // MARK AS VIEWED
  const markViewed = (id) => {

    if (!viewed.includes(id)) {
      setViewed([...viewed, id]);
    }
  };

  return (

    <Container
      sx={{
        marginTop: 4,
        minHeight: "100vh",
        backgroundColor: "#f8f9fa",
        padding: 3,
        borderRadius: 3
      }}
    >

      {/* TITLE */}

      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{
          color: "#1976d2",
          fontWeight: "bold",
          marginBottom: 4
        }}
      >

        Campus Notifications

      </Typography>

      {/* FILTERS */}

      <Grid
        container
        spacing={2}
        marginBottom={4}
      >

        {/* TYPE FILTER */}

        <Grid item xs={12} md={6}>

          <FormControl fullWidth>

            <InputLabel>
              Notification Type
            </InputLabel>

            <Select
              value={type}
              label="Notification Type"
              onChange={(e) => setType(e.target.value)}
            >

              <MenuItem value="">
                All
              </MenuItem>

              <MenuItem value="Event">
                Event
              </MenuItem>

              <MenuItem value="Result">
                Result
              </MenuItem>

              <MenuItem value="Placement">
                Placement
              </MenuItem>

            </Select>

          </FormControl>

        </Grid>

        {/* LIMIT FILTER */}

        <Grid item xs={12} md={6}>

          <FormControl fullWidth>

            <InputLabel>
              Limit
            </InputLabel>

            <Select
              value={limit}
              label="Limit"
              onChange={(e) => setLimit(e.target.value)}
            >

              <MenuItem value={5}>
                5
              </MenuItem>

              <MenuItem value={10}>
                10
              </MenuItem>

              <MenuItem value={15}>
                15
              </MenuItem>

            </Select>

          </FormControl>

        </Grid>

      </Grid>

      {/* NOTIFICATION CARDS */}

      <Grid container spacing={3}>

        {
          notifications.map((item) => (

            <Grid
              item
              xs={12}
              md={6}
              key={item.ID}
            >

              <Card

                onClick={() => markViewed(item.ID)}

                sx={{

                  backgroundColor:
                    viewed.includes(item.ID)
                      ? "#f5f5f5"
                      : "#ffffff",

                  border:
                    viewed.includes(item.ID)
                      ? "1px solid #d3d3d3"
                      : "2px solid #1976d2",

                  borderRadius: "12px",

                  boxShadow:
                    "0 2px 8px rgba(0,0,0,0.1)",

                  cursor: "pointer",

                  transition: "0.3s"
                }}
              >

                <CardContent>

                  {/* TYPE */}

                  <Typography
                    variant="h6"
                    sx={{
                      color: "#1976d2",
                      fontWeight: "bold"
                    }}
                  >

                    {item.Type}

                  </Typography>

                  {/* MESSAGE */}

                  <Typography
                    sx={{
                      marginTop: 1
                    }}
                  >

                    {item.Message}

                  </Typography>

                  {/* TIME */}

                  <Typography
                    variant="body2"
                    sx={{
                      marginTop: 1,
                      color: "gray"
                    }}
                  >

                    {item.Timestamp}

                  </Typography>

                  {/* STATUS */}

                  <Typography
                    sx={{
                      marginTop: 2,
                      fontWeight: "bold",
                      color:
                        viewed.includes(item.ID)
                          ? "gray"
                          : "green"
                    }}
                  >

                    {
                      viewed.includes(item.ID)
                        ? "Viewed"
                        : "New Notification"
                    }

                  </Typography>

                </CardContent>

              </Card>

            </Grid>
          ))
        }

      </Grid>

    </Container>
  );
}

export default App;