import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

const PizzaSize = () => (
  <h2>
    Choose your pizza size...
  </h2>
);

const App = () => {

  return (
    <div>
      <h1>Our React Components</h1>
      <PizzaSize />
    </div>
  );
};

export default App;
