"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function Nasa() {
  const [roverPhoto, setRoverPhoto] = useState(null);

  useEffect(() => {
    const fetchRoverPhoto = async () => {
      const response = await fetch(
        "https://api.nasa.gov/planetary/apod/?date=2025-06-05&api_key=WIq797DkI328Z1ZmTqrxcHetUfAz7g1TyB8zqHJp",
      );

      const data = await response.json();
      setRoverPhoto(data);
    };

    fetchRoverPhoto();
  }, []);

  return (
    <div>
      {roverPhoto ? (
        <div>
          <h1>{roverPhoto.title}</h1>
          <Image
            src={roverPhoto.url}
            alt={roverPhoto.title}
            width={600}
            height={400}
          />
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}
