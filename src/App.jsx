import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [dogImage, setDogImage] = useState(null);
  const [dogName, setDogName] = useState(null);
  const [nextDog, setNextDog] = useState(0);
  const extractDogName = (url) => {
    const parts = url.split("/");
    const breed = parts[parts.indexOf("breeds") + 1];
    setDogName(breed);
  };

  useEffect(() => {
    const getRanDomDogImage = async () => {
      const response = await axios.get(
        "https://dog.ceo/api/breeds/image/random"
      );
      if (response && response.data) {
        setDogImage(response?.data?.message);
        extractDogName(response?.data?.message);
      }
    };

    getRanDomDogImage();
  }, [nextDog]);

  return (
    <div className="App">
      <button onClick={() => setNextDog(nextDog + 1)}>Next Dog</button>
      <h1>Dog name {dogName}</h1>
      <img src={dogImage} alt="DogImage" />
    </div>
  );
}

export default App;
