/* JSON Demonstration Using COVID-19 Data
   Populate HTML by dynamically adding rows
 */

async function getData() {
  // Define variables to store data
  const state = [];
  const positive = [];
  const hospitalized = [];
  let avgCases;
  let avgHospitalized

  const data = await fetch("covid19.json") // fetch data
    .then(data => data.json())             // Convert response to JS object
    .then(data => {
      // Initialize total hospitalized and positive cases to add to for later avg calc
      let total_hospitalized = 0;
      let total_cases = 0;

      // Push data into the HTML table and add the rows one at a time
      for (let i = 0; i < data.length; i++) {
        state.push(data[i].state);
        positive.push(data[i].positive);
        hospitalized.push(data[i].hospitalizedCurrently)

        // Update total variables
        total_hospitalized += hospitalized[i];
        total_cases += positive[i];
      }

      // Calculate averages using total value divided by number of data points
      avgCases = total_cases / data.length
      avgHospitalized = total_hospitalized / data.length

      // Set average data column text to display the rounded averages
      document.getElementById("avg-cases").innerHTML = `Average of Positive Cases: ${Math.round(avgCases)}`;
      document.getElementById("avg-hosp").innerHTML = `Average of Currently Hospitalized: ${Math.round(avgHospitalized)}`;
    })

    // Return state and positive tables to use in chart
    return {state, positive}
}

async function createChart() {
    const data = await getData();   // Wait until getData() processes the data
    const lineChart = document.getElementById('lineChart');     // Get the html element that will hold the chart

    const myChart = new Chart(lineChart, {  // Construct the chart    
        type: 'line',
        data: {                         // Define data
            labels: data.state,        // x-axis labels
            datasets: [                 
                {
                    label:    `Positive Cases`,     // Dataset label for legend
                    data:     data.positive,     // Reference to array of y-values
                    fill:     false,           // Fill area under the linechart (true = yes, false = no)
                    borderColor:      'rgba(0, 180, 13, 1)',      // Color for data marker border
                    borderWidth:      2,   // Data marker border width
                    tension: 0.3      // Line smoothness
                }
        ]
        },
        options: {                        // Define display chart display options 
            responsive: true,             // Re-size based on screen size
            maintainAspectRatio: false,
            scales: {                     // Display options for x & y axes
                x: {                      // x-axis properties
                    title: {
                        display: true,
                        text: 'State',     // x-axis title
                        font: {                   // font properties
                            size: 17
                        },
                        color: "rgba(60, 90, 70, 1)"
                    },
                    ticks: {                      // x-axis tick mark properties
                    font: {
                        size: 13  
                    },
                    color: "rgba(60, 90, 70, 1)"
                    },
                    grid: {                       // x-axis grid properties
                        color: '#00480d81'
                    }
                },
                y: {                              // y-axis properties
                    title: {
                        display: true,                          
                        text: 'Number of Positive Cases',     // y-axis title
                        font: {
                            size: 17
                        },
                        color: "rgba(60, 90, 70, 1)"
                    },
                    ticks: {    
                        maxTicksLimit: data.positive.length/10,        // Limit # of tick marks
                        font: {
                            size: 13
                        },
                        color: "rgba(60, 90, 70, 1)"
                    },
                    grid: {                       // y-axis gridlines
                        color: '#00480d81'
                    }
                }
            },
            plugins: {                  // Display options for title and legend
                title: {
                    display: true,
                    text: 'COVID-19 Cases by State',
                    font: {
                        size: 24
                    },
                    color: "rgba(60, 90, 70, 1)",
                    padding: {
                        top: 10,
                        bottom: 30
                    }
                },
                legend: { // Hide legend
                    display: false,
                    align: 'start',
                    position: 'bottom',
                    labels: {
                        font: {
                            size: 14
                        }
                    }
                }
            }
        }       
    });
}

// Get data, create chart, add to HTML element
createChart();