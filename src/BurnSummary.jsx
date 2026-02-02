function BurnSummary({ExerciseName, Duration, Calories, TotalBurn}) {
  return (
    <div>
        <h1>Workout Summary</h1>
        <p>Exercise Name: {ExerciseName}</p>
        <p>Duration: {Duration} minutes</p>
        <p>Calories Burned: {Calories} kcal</p>
        <p>Total Burned: {TotalBurn} kcal</p>


    </div>
  );
}
export default BurnSummary