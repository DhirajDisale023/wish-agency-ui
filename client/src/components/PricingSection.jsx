import { Container, Grid, Card, CardContent, Typography, Button } from "@mui/material";
import { pricing } from "../config/pricing";

export default function PricingSection() {
  return (
    <Container sx={{ py: 10 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Pricing Plans
      </Typography>

      <Grid container spacing={4} sx={{ mt: 2 }}>
        {pricing.map((plan, i) => (
          <Grid item xs={12} md={4} key={i}>
            <Card sx={{ textAlign: "center", py: 4 }}>
              <CardContent>
                <Typography variant="h6">{plan.title}</Typography>
                <Typography variant="h4" sx={{ my: 2 }}>
                  {plan.price}
                </Typography>
                {plan.features.map((f, idx) => (
                  <Typography key={idx} color="text.secondary">
                    {f}
                  </Typography>
                ))}
                <Button variant="contained" sx={{ mt: 3 }}>
                  Choose Plan
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
