import Place from "./components/Place.jsx";
import { AVAILABLE_PLACES } from "./data.js";


function App() {
  return (
    <>
      <header>
        <h1>PlacePicker</h1>
        <p>Where would you like to go?</p>
        <h2>Pick one you want to go Gg Erry</h2>
      </header>
      <main>
        <section className="places-category">
          <ul className="places">
            {/* For each place from AVAILABLE_PLACES, create a Place component */}
          {AVAILABLE_PLACES.map((place) => (
             <li key={place.id} className="place-item ">
                <button>
                  <img src={place.image.src} 
                  alt={place.image.alt} />
                </button>
                <h3 style={{color: "blue"}}>{place.title} love it @soMuch</h3>
            </li>
            
          ))};
           
          </ul>
        </section>
      </main>
    </>
  );
}

export default App;
