# Lotka-Volterra Simulation (Rabbits & Wolves)

A simple JavaScript simulation of the **Lotka-Volterra model**, visualising the population dynamics between prey (rabbits) and predators (wolves).



## 📋 The Model

The simulation calculates the population of each species at every time step $n$ using the following discrete equations:

### Prey (Rabbits)
$$x_{n+1} = x_n + \alpha x_n - \beta x_n y_n$$

### Predators (Wolves)
$$y_{n+1} = y_n + \delta x_n y_n - \gamma y_n$$

## 🧪 Parameters

You can experiment with the dynamics by adjusting these biological variables in the code:

| Parameter | Description | Effect |
| :--- | :--- | :--- |
| **$\alpha$** (Alpha) | Natural growth of prey | Rate at which rabbits reproduce in the absence of wolves. |
| **$\beta$** (Beta) | Predator efficiency | How effectively wolves hunt and reduce the rabbit population. |
| **$\delta$** (Delta) | Predator growth rate | How much the wolf population increases for every rabbit consumed. |
| **$\gamma$** (Gamma) | Natural death of predators | Rate at which wolves die due to natural causes. |

## 🚀 How to Run

1. **Clone the repo**:
   ```bash
   git clone [https://github.com/your-username/lotka-volterra-js.git](https://github.com/your-username/lotka-volterra-js.git)

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the simulation**:
   ```bash
   node simulation.js
   ```  

4. **Open the simulation in your browser**:
   Open the `index.html` file in your browser.