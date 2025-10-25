import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Card,
  CardContent,
  Tabs,
  Tab,
  Box,
  Paper,
  CircularProgress,
  Alert
} from '@mui/material';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import axios from 'axios';

// API base URL
const API_BASE_URL = 'http://localhost:8000';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

function App() {
  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sampleData, setSampleData] = useState<any>(null);
  const [mathData, setMathData] = useState<any>(null);
  const [statsData, setStatsData] = useState<any>(null);
  const [timeSeriesData, setTimeSeriesData] = useState<any>(null);

  const colors = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#00ff00'];

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const [sample, math, stats, timeSeries] = await Promise.all([
        axios.get(`${API_BASE_URL}/api/charts/sample-data`),
        axios.get(`${API_BASE_URL}/api/charts/math-functions`),
        axios.get(`${API_BASE_URL}/api/charts/statistics`),
        axios.get(`${API_BASE_URL}/api/charts/time-series`)
      ]);
      
      setSampleData(sample.data);
      setMathData(math.data);
      setStatsData(stats.data);
      setTimeSeriesData(timeSeries.data);
    } catch (err) {
      setError('Failed to fetch data from API. Make sure the backend is running on port 8000.');
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const renderSampleCharts = () => {
    if (!sampleData) return <CircularProgress />;

    const lineChartData = sampleData.line_chart.x.map((x: number, i: number) => ({
      x,
      sine: sampleData.line_chart.y1[i],
      cosine: sampleData.line_chart.y2[i]
    }));

    const barChartData = sampleData.bar_chart.categories.map((cat: string, i: number) => ({
      subject: cat,
      score: sampleData.bar_chart.values[i]
    }));

    const pieChartData = sampleData.pie_chart.labels.map((label: string, i: number) => ({
      name: label,
      value: sampleData.pie_chart.values[i]
    }));

    const scatterData = sampleData.scatter_plot.x.map((x: number, i: number) => ({
      x,
      y: sampleData.scatter_plot.y[i]
    }));

    return (
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
        <Box sx={{ flex: '1 1 45%', minWidth: 300 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Line Chart - Trigonometric Functions</Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={lineChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="x" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="sine" stroke="#8884d8" strokeWidth={2} />
                  <Line type="monotone" dataKey="cosine" stroke="#82ca9d" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ flex: '1 1 45%', minWidth: 300 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Bar Chart - Subject Scores</Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="subject" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="score" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ flex: '1 1 45%', minWidth: 300 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Pie Chart - Study Hours</Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry: any) => `${entry.name} ${(entry.percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieChartData.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ flex: '1 1 45%', minWidth: 300 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Scatter Plot - Correlation</Typography>
              <ResponsiveContainer width="100%" height={300}>
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="x" name="X" />
                  <YAxis dataKey="y" name="Y" />
                  <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                  <Scatter data={scatterData} fill="#8884d8" />
                </ScatterChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Box>
      </Box>
    );
  };

  const renderMathFunctions = () => {
    if (!mathData) return <CircularProgress />;

    const mathChartData = mathData.x_values.map((x: number, i: number) => ({
      x,
      quadratic: mathData.quadratic[i],
      cubic: mathData.cubic[i],
      exponential: mathData.exponential[i],
      logarithmic: mathData.logarithmic[i],
      sine: mathData.sine[i],
      cosine: mathData.cosine[i]
    }));

    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <Box>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Mathematical Functions</Typography>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={mathChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="x" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="quadratic" stroke="#8884d8" strokeWidth={2} />
                  <Line type="monotone" dataKey="cubic" stroke="#82ca9d" strokeWidth={2} />
                  <Line type="monotone" dataKey="exponential" stroke="#ffc658" strokeWidth={2} />
                  <Line type="monotone" dataKey="logarithmic" stroke="#ff7300" strokeWidth={2} />
                  <Line type="monotone" dataKey="sine" stroke="#00ff00" strokeWidth={2} />
                  <Line type="monotone" dataKey="cosine" stroke="#ff00ff" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Box>
      </Box>
    );
  };

  const renderStatistics = () => {
    if (!statsData) return <CircularProgress />;

    const normalHistData = statsData.normal_distribution.histogram.counts.map((count: number, i: number) => ({
      bin: statsData.normal_distribution.histogram.bins[i],
      count
    }));

    return (
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
        <Box sx={{ flex: '1 1 30%', minWidth: 300 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Normal Distribution</Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={normalHistData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="bin" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ flex: '1 1 30%', minWidth: 300 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Exponential Distribution</Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={statsData.exponential_distribution.histogram.counts.map((count: number, i: number) => ({
                  bin: statsData.exponential_distribution.histogram.bins[i],
                  count
                }))}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="bin" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ flex: '1 1 30%', minWidth: 300 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Uniform Distribution</Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={statsData.uniform_distribution.histogram.counts.map((count: number, i: number) => ({
                  bin: statsData.uniform_distribution.histogram.bins[i],
                  count
                }))}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="bin" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#ffc658" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Box>
      </Box>
    );
  };

  const renderTimeSeries = () => {
    if (!timeSeriesData) return <CircularProgress />;

    const timeSeriesChartData = timeSeriesData.dates.map((date: string, i: number) => ({
      date,
      value: timeSeriesData.values[i],
      trend: timeSeriesData.trend[i],
      seasonal: timeSeriesData.seasonal[i]
    }));

    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <Box>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Time Series Analysis</Typography>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={timeSeriesChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="value" stroke="#8884d8" strokeWidth={2} name="Actual" />
                  <Line type="monotone" dataKey="trend" stroke="#82ca9d" strokeWidth={2} name="Trend" />
                  <Line type="monotone" dataKey="seasonal" stroke="#ffc658" strokeWidth={2} name="Seasonal" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Box>
      </Box>
    );
  };

  return (
    <div className="App">
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Learning Charts Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Paper sx={{ width: '100%' }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={tabValue} onChange={handleTabChange} aria-label="chart tabs">
              <Tab label="Sample Charts" />
              <Tab label="Math Functions" />
              <Tab label="Statistics" />
              <Tab label="Time Series" />
            </Tabs>
          </Box>

          <TabPanel value={tabValue} index={0}>
            {loading ? <CircularProgress /> : renderSampleCharts()}
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            {loading ? <CircularProgress /> : renderMathFunctions()}
          </TabPanel>

          <TabPanel value={tabValue} index={2}>
            {loading ? <CircularProgress /> : renderStatistics()}
          </TabPanel>

          <TabPanel value={tabValue} index={3}>
            {loading ? <CircularProgress /> : renderTimeSeries()}
          </TabPanel>
        </Paper>
      </Container>
    </div>
  );
}

export default App;