document.addEventListener('DOMContentLoaded', () => {
  async function loadData() {

        try {
            // fetch the data
            const response = await fetch('data.json');

            // handle errors if the request fails
            if (!response.ok) {
                throw new Error(`HTTP Error: Status: ${response.status}`);
            }

            // parse the JSON 
            const data = await response.json();

            // return our retrieved data
            return data;
            
        } catch (err) {
            console.log("Error loading JSON: ", err);
        }
    }


  async function initiateGraph() {
    // retrieve our JSON data array
      data = await loadData();
      // console that our returned content is an array
      console.log(Array.isArray(data));

      // graph margins and dimensions
      const margin = {top: 10, rigth: 30, bottom: 90, left: 40};
      const totalWidth = 500;
      const totalHeight = 500;
      const width = totalWidth - margin.left - margin.rigth;
      const height = totalHeight - (margin.top) - (margin.bottom);

      // create the SVG outline with an inner <g>
      const svg= d3.select("#chart")
      .append("svg")
      .attr("width", totalWidth)
      .attr("height", totalHeight)
      // .style("background-color", "lightblue")
      .append("g")
      .attr("transform",
        "translate(" + margin.left + "," + margin.top + ")");

      // term and students
      const x = d3.scaleBand()
      .domain(data.map(d => d.term))
      .range([0, width])
      .padding(0.2);

      const y = d3.scaleLinear()
      .domain([0, d3.max(data, d => +d.students)])
      .nice()
      .range([height, 0]);

        

      // 5) Axes
      svg.append('g')
        .attr('transform', `translate(0,${height})`)
        .call(d3.axisBottom(x))
        .selectAll('text')
          .attr('transform', 'translate(-10,0) rotate(-45)')
          .style('text-anchor', 'end');

      svg.append('g').call(d3.axisLeft(y));

      // 6) Bars (start at 0, animate up)
      const bars = svg.selectAll('rect')
        .data(data)
        .enter()
        .append('rect')
          .attr('x', d => x(d.term))
          .attr('width', x.bandwidth())
          .attr('y', y(0))
          .attr('height', height - y(0))
          .attr('fill', '#69b3a2');



      bars.transition()
        .duration(800)
        .attr('y', d => y(+d.students))
        .attr('height', d => height - y(+d.students))
        .delay((d, i) => i * 100);

        }

      initiateGraph();
        

})


