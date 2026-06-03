import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleHandler = (index) => {
    setOpenIndex(openIndex == index ? null : index);
  };
  return !items || items.length === 0 ? (
    "No items available"
  ) : (
    <div className="accordion">
      {items.map((item, index) => (
        <div key={index} className="accordion-item">
          <button
            className="accordion-title"
            onClick={() => toggleHandler(index)}
          >
            {item.title}{" "}
            {openIndex === index ? (
              <FaChevronUp className="right" />
            ) : (
              <FaChevronDown className="right" />
            )}
          </button>
          {openIndex === index && (
            <div className="accordion-content">
              <p>{item.content}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default Accordion;
