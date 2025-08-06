
// This loop prints numbers from 1 to 10, but skips 5 and stops at 8
for (let i = 1; i <= 100; i++) {
    // This 'continue' statement makes the code to skips the rest of the loop body when i = 5
    if (i === 50) {
        continue;
    }
    // The 'break' statement exits the loop completely when i = 80
    if (i === 80) {
        break;
    }
    console.log(i);
}