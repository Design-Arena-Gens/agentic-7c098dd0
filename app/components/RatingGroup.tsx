import { ChangeEvent } from "react";

type RatingGroupProps = {
  value: number;
  onChange: (value: number) => void;
};

const RATING_SCALE = [
  { value: 1, label: "Needs improvement" },
  { value: 2, label: "Below expectations" },
  { value: 3, label: "Meets expectations" },
  { value: 4, label: "Exceeds expectations" },
  { value: 5, label: "Outstanding" }
];

export function RatingGroup({ value, onChange }: RatingGroupProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(Number(event.target.value));
  };

  return (
    <div className="rating-group" role="radiogroup" aria-label="Service rating">
      {RATING_SCALE.map((rating) => {
        const isActive = rating.value === value;
        return (
          <label
            key={rating.value}
            className={isActive ? "rating-group__option rating-group__option--active" : "rating-group__option"}
          >
            <input
              type="radio"
              name="service-rating"
              value={rating.value}
              checked={isActive}
              onChange={handleChange}
            />
            <span aria-hidden="true">{rating.value}</span>
            <span className="sr-only">{rating.label}</span>
          </label>
        );
      })}
    </div>
  );
}
