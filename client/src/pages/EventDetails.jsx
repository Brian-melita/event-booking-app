import React from "react";
import worship from "../assets/worship.jpg";

const event = {
  id: 3,
  title: "Kimbilio Worship",
  genre: "Cultural Event",
  rating: 8.6,
  votes: "84.1K",
  img: worship,
  languages: "English, Swahili",
  age: "13+",
};

const EventDetails = () => {
  return (
    <>
      {/* event Details */}

      <div
        className="relative text-white font-sans px-4 py-10"
        style={{
          backgroundImage: `url(${event.img})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* darkness */}
        <div className="absolute inset-0 bg-black opacity-70"></div>
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row gap-10">
          {/* Poster */}
          <div>
            <img
              src={event.img}
              alt={event.title}
              className="rounded-xl w-52 shadow-xl"
            />
          </div>

          {/* details */}
          <div className="flex flex-col justify-start flex-1">
            <h1 className="text-4xl font-bold mb-4">{event.title}</h1>

            <div className="flex items-center gap-4 mb-3">
              <div className="bg-[#3a3a3a] px-4 py-2 rounded-md flex items-center gap-2 text-sm">
                <span className="text-[#3f6fb8] font-bold">
                  ⭐ {event.rating}
                </span>

                <span className="text-gray-300">{event.votes} Votes</span>
                <button className="cursor-pointer bg-[#2f2f2f] ml-6 px-4 py-2 rounded-md hove:bg-[#4a4a4a]">
                  Rate Now
                </button>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm mb-4">
              <span className="bg-[#3a3a3a] px-3 py-1 rounded">
                {event.format.join(", ")}
              </span>
              <span className="bg-[#3a3a3a] px-3 py-1 rounded">
                {event?.data.format.join(", ")}
              </span>
            </div>
          </div>

          {/* share button */}
          <div></div>
        </div>
      </div>
    </>
  );
};

export default EventDetails;
