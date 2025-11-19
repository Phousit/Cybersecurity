import React from "react";
import { MoreVertical, CalendarRange } from "lucide-react";

const FindingCard = ({ card }) => {
  return (
    <div className="bg-[#2f302f] p-3 rounded-md shadow-lg mb-3 cursor-grab hover:shadow-xl transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <p className="text-sm font-semibold text-gray-300">{card.id}</p>
        <MoreVertical
          size={16}
          className="text-gray-500 hover:text-white cursor-pointer"
        />
      </div>

      {card.image && (
        <div
          className="h-24 bg-cover bg-center rounded-sm mb-2"
          style={{ backgroundImage: "url(/path/to/placeholder/image.png)" }}
        >
          <div className="h-full w-full bg-black/50 flex items-center justify-center text-gray-300 text-xs"></div>
        </div>
      )}

      <p
        className={`text-base font-medium ${
          card.image ? "mt-2" : ""
        } text-white`}
      >
        {card.title}
      </p>
      <div className="flex justify-between items-end mt-2">
        <div className=" flex text-sm text-gray-400">
          <CalendarRange size={14} className="inline-block mr-1" />
          <span className="block text-xs">{card.date}</span>
        </div>

        {card.tags &&
          card.tags.map((tag) => (
            <div
              key={tag}
              className="w-7 h-7 flex items-center justify-center bg-yellow-600 text-white text-xs font-bold rounded-sm"
            >
              {tag}
            </div>
          ))}
      </div>
    </div>
  );
};

export default FindingCard;
