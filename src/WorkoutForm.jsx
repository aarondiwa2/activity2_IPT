import { useState } from 'react'
import BurnSummary from './BurnSummary'
import './App.css'

function WorkoutForm() {
    const [workoutName, setWorkoutName] = useState('');
    const [workoutDuration, setWorkoutDuration] = useState(null);
    const [caloriesPerMinute, setCaloriesPerMinute] = useState(null);
    const totalBurn = workoutDuration * caloriesPerMinute;

    return (

        <>
            <div className='maincontainer'>
                <h1>Workout Details</h1>
                <label htmlFor="workoutName">Exercise Name:</label>
                <input className='inputs' type="text" name="workoutName" value={workoutName} onChange={(event) => setWorkoutName(event.target.value)} />

                <label htmlFor="workoutDuration">Duration (Minutes):</label>
                <input className='inputs' type="number" name="workoutDuration" value={workoutDuration} onChange={(event) => setWorkoutDuration(event.target.value)} />

                <label htmlFor="workoutType">Calories per minute:</label>
                <input className='inputs' type="number" name="caloriesPerMinute" value={caloriesPerMinute} onChange={(event) => setCaloriesPerMinute(event.target.value)} /> <br /> <br />



                <button style={{ backgroundColor: "#e29014" }} onClick={() => {
                    setWorkoutDuration('');
                    setCaloriesPerMinute('');
                    setWorkoutName('');



                }}> Clear Log</button>
                <div>
                    <BurnSummary ExerciseName={workoutName} Duration={workoutDuration} Calories={caloriesPerMinute} TotalBurn={totalBurn} />
                </div>


            </div>




        </>

    );


}
export default WorkoutForm