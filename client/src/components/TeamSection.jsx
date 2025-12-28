import { Container, Grid, Card, CardContent, Avatar, Typography } from "@mui/material";
import { team } from "../config/team";

export default function TeamSection() {
  return (
    <Container sx={{ py: 10 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Our Team
      </Typography>

      <Grid container spacing={4} sx={{ mt: 2 }}>
        {team.map((member, i) => (
          <Grid item xs={12} md={4} key={i}>
            <Card sx={{ textAlign: "center", py: 4 }}>
              <Avatar
                src={member.image}
                sx={{ width: 96, height: 96, mx: "auto", mb: 2 }}
              />
              <CardContent>
                <Typography variant="h6">{member.name}</Typography>
                <Typography color="text.secondary">
                  {member.role}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
