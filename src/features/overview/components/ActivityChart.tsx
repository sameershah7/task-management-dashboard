import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
} from 'recharts';

export interface ActivityData {
    day: string;
    completed: number;
    created: number;
}

const weeklyTaskStats: ActivityData[] = [
    { day: 'Mon', completed: 4, created: 6 },
    { day: 'Tue', completed: 7, created: 5 },
    { day: 'Wed', completed: 5, created: 8 },
    { day: 'Thu', completed: 9, created: 7 },
    { day: 'Fri', completed: 6, created: 10 },
    { day: 'Sat', completed: 3, created: 4 },
    { day: 'Sun', completed: 8, created: 6 },
];



function ActivitChart() {
    return (
        <section className="activity-chart">
            <h3>Task Activity</h3>
            <p>Containing Task completion over the last 7 days.</p>

            <ResponsiveContainer
                width="100%"
                height={300}
            >
                <LineChart
                    data={weeklyTaskStats}
                >
                    <CartesianGrid strokeDasharray="3 3"></CartesianGrid>
                    <XAxis dataKey="day"></XAxis>
                    <YAxis></YAxis>
                    <Tooltip></Tooltip>
                    <Legend></Legend>
                    <Line
                        type="monotone"
                        dataKey="created"
                        name="Created"
                        stroke="#87CEEB"
                        strokeWidth={2}
                    />
                    <Line
                        type="monotone"
                        dataKey="completed"
                        name="Completed"
                        stroke="#1E3A5F"
                        strokeWidth={2}
                    />
                </LineChart>
            </ResponsiveContainer>
        </section>
    )
}

export default ActivitChart
