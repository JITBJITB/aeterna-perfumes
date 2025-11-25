const express = require('express');
const cors = require('cors');
const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

app.post('/api/validate-discount', (req, res) => {
    // Mock logic: Simulate a check. 
    // In a real app, this would check the user's purchase history.
    // Here we just return true for demonstration purposes if a specific ID is sent, or random.
    // Let's make it always return true for the "Discovery Set" logic to show the happy path, 
    // or random to show the logic. Let's go with random for "simulation".

    const hasDiscount = Math.random() > 0.3; // 70% chance of discount

    console.log('Validating discount for user...');

    setTimeout(() => {
        res.json({
            discountApplied: hasDiscount,
            message: hasDiscount ? 'Discount applied' : 'No discount available'
        });
    }, 1500); // Simulate network delay
});

app.listen(port, () => {
    console.log(`Mock backend listening at http://localhost:${port}`);
});
