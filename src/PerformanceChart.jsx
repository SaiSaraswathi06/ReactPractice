import React from "react";
import ReactApexChart from "react-apexcharts";
const PerformanceChart = () => {
  const [chartData] = React.useState({
    series: [
      {
        name: "Website Visits",
        type: "column",
        data: [440, 505, 414, 671, 227, 413, 201, 352, 752, 320, 257, 160],
      },
      {
        name: "Active Users",
        type: "line",
        data: [23, 42, 35, 27, 43, 22, 17, 31, 22, 22, 12, 16],
      },
    ],
    options: {
      chart: {
        height: 350,
        type: "line",
        toolbar: {
          show: true,
        },
      },
      stroke: {
        width: [0, 4],
      },
      title: {
        text: "Monthly Performance Overview",
        align: "center",
        style: {
          fontSize: "18px",
          fontWeight: "bold",
          color: "#333",
        },
      },
      dataLabels: {
        enabled: true,
        enabledOnSeries: [1],
      },
      labels: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ],
      xaxis: {
        type: "category",
      },
      yaxis: [
        {
          title: {
            text: "Website Visits",
          },
        },
        {
          opposite: true,
          title: {
            text: "Active Users",
          },
        },
      ],
      tooltip: {
        shared: true,
        intersect: false,
      },
      colors: ["#008FFB", "#FEB019"],
      legend: {
        position: "top",
      },
    },
  });

  return (
    <div style={{ margin: "40px" }}>
      <ReactApexChart
        options={chartData.options}
        series={chartData.series}
        height={350}
      />
    </div>
  );
};
export default PerformanceChart;
