# Lotka-Volterra Simulation

A lightweight JavaScript implementation of the **Lotka-Volterra equations**, also known as the predator-prey equations. This project visualizes how two species interact over time within a shared ecosystem.



## 📋 Overview

The simulation uses a pair of first-order, non-linear, differential equations to describe the dynamics of biological systems in which two species interact:
1.  **Prey** (e.g., rabbits)
2.  **Predators** (e.g., foxes)

The population levels change based on birth rates, death rates, and the frequency of interaction between the two species.

$$\frac{dx}{dt} = \alpha x - \beta xy$$
$$\frac{dy}{dt} = \delta xy - \gamma y$$

## 🚀 Features

* **Real-time Visualization**: Watch the population curves evolve dynamically.
* **Vanilla JS**: No heavy frameworks—just pure JavaScript and HTML5 Canvas.
* **Simple Logic**: Easy-to-read code, perfect for educational purposes.

## 🛠️ Getting Started

1.  **Clone the repository**:
    ```bash
    git clone [https://github.com/your-username/lotka-volterra-js.git](https://github.com/your-username/lotka-volterra-js.git)
    ```
2.  **Open the project**:
    Simply open `index.html` in your favorite web browser.

## 🧪 Parameters
You can tweak the following variables in the code to see different outcomes (stable cycles, extinction, or explosions):
* `alpha`: Prey growth rate.
* `beta`: Predation rate.
* `gamma`: Predator death rate.
* `delta`: Predator growth rate per prey consumed.

## 📝 License
This project is open-source and available under the MIT License.