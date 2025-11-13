import React from "react";

// A lightweight local SVG body with front and back views.
// Each part has a data-part attribute (normalized id) and clicking either front/back
// will call onClick(partId).

export default function BodyBothSides({ partsInput = {}, onClick = () => {} }) {
  const part = (id, svgProps) => {
    const selected = partsInput[id] && partsInput[id].selected;
    return (
      <svg
        {...svgProps}
        id={`${id}`}
        data-part={id}
        onClick={() => onClick(id)}
        style={{ cursor: "pointer", pointerEvents: "auto" }}
        className={selected ? "selected" : ""}
      >
        {/* Use path placeholders taken from the original package for each part */}
      </svg>
    );
  };

  // We'll assemble the front and back using the original path data (trimmed/simplified)
  return (
    <div
      className="body-both"
      style={{
        display: "flex",
        gap: 18,
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div style={{ marginBottom: 6, fontWeight: 600 }}>Front</div>
        <div style={{ width: 220, position: "relative" }}>
          {/* Head */}
          <svg
            className={`body-svg ${
              partsInput["head"]?.selected ? "selected" : ""
            }`}
            id="head"
            data-part="head"
            onClick={() => onClick("head")}
            xmlns="http://www.w3.org/2000/svg"
            width="56.594"
            height="95.031"
            viewBox="0 0 56.594 95.031"
            style={{ display: "block", margin: "0 auto" }}
          >
            <path
              d="M15.92 68.5l8.8 12.546 3.97 13.984-9.254-7.38-4.622-15.848zm27.1 0l-8.8 12.546-3.976 13.988 9.254-7.38 4.622-15.848zm6.11-27.775l.108-11.775-21.16-14.742L8.123 26.133 8.09 40.19l-3.24.215 1.462 9.732 5.208 1.81 2.36 11.63 9.72 11.018 10.856-.324 9.56-10.37 1.918-11.952 5.207-1.81 1.342-9.517z"
              fill="#57c9d5"
            />
          </svg>

          {/* Shoulders */}
          <svg
            className={`body-svg ${
              partsInput["left_shoulder"]?.selected ? "selected" : ""
            }`}
            id="left_shoulder"
            data-part="left_shoulder"
            onClick={() => onClick("left_shoulder")}
            xmlns="http://www.w3.org/2000/svg"
            width="109.532"
            height="46.594"
            viewBox="0 0 109.532 46.594"
            style={{ display: "block", margin: "6px auto" }}
          >
            <path
              d="m 38.244,-0.004 1.98,9.232 -11.653,2.857 -7.474,-2.637 z"
              fill="#57c9d5"
            />
          </svg>
          <svg
            className={`body-svg ${
              partsInput["right_shoulder"]?.selected ? "selected" : ""
            }`}
            id="right_shoulder"
            data-part="right_shoulder"
            onClick={() => onClick("right_shoulder")}
            xmlns="http://www.w3.org/2000/svg"
            width="109.532"
            height="46.594"
            viewBox="0 0 109.532 46.594"
            style={{ display: "block", margin: "6px auto" }}
          >
            <path
              d="m 3.2759972,-0.004 -1.98,9.232 11.6529998,2.857 7.473999,-2.637 z"
              fill="#57c9d5"
            />
          </svg>

          {/* Chest */}
          <svg
            className={`body-svg ${
              partsInput["chest"]?.selected ? "selected" : ""
            }`}
            id="chest"
            data-part="chest"
            onClick={() => onClick("chest")}
            xmlns="http://www.w3.org/2000/svg"
            width="86.594"
            height="45.063"
            viewBox="0 0 86.594 45.063"
            style={{ display: "block", margin: "6px auto" }}
          >
            <path
              d="M19.32 0l-9.225 16.488-10.1 5.056 6.15 4.836 4.832 14.07 11.2 4.616 17.85-8.828-4.452-34.7z"
              fill="#57c9d5"
            />
          </svg>

          {/* Arms */}
          <svg
            className={`body-svg ${
              partsInput["left_arm"]?.selected ? "selected" : ""
            }`}
            id="left_arm"
            data-part="left_arm"
            onClick={() => onClick("left_arm")}
            xmlns="http://www.w3.org/2000/svg"
            width="156.344"
            height="119.25"
            viewBox="0 0 156.344 119.25"
            style={{ display: "block", margin: "6px auto" }}
          >
            <path
              d="m21.12,56.5a1.678,1.678 0 0 1 -0.427,0.33l0.935,8.224l12.977,-13.89l1.2,-8.958"
              fill="#57c9d5"
            />
          </svg>
          <svg
            className={`body-svg ${
              partsInput["right_arm"]?.selected ? "selected" : ""
            }`}
            id="right_arm"
            data-part="right_arm"
            onClick={() => onClick("right_arm")}
            xmlns="http://www.w3.org/2000/svg"
            width="156.344"
            height="119.25"
            viewBox="0 0 156.344 119.25"
            style={{ display: "block", margin: "6px auto" }}
          >
            <path
              d="m 18.997,56.5 a 1.678,1.678 0 0 0 0.427,0.33"
              fill="#57c9d5"
            />
          </svg>

          {/* Legs */}
          <svg
            className={`body-svg ${
              partsInput["left_leg"]?.selected ? "selected" : ""
            }`}
            id="left_leg"
            data-part="left_leg"
            onClick={() => onClick("left_leg")}
            xmlns="http://www.w3.org/2000/svg"
            width="93.626"
            height="250.625"
            viewBox="0 0 93.626 250.625"
            style={{ display: "block", margin: "6px auto" }}
          >
            <path
              d="m 18.00179,139.99461 -0.664,5.99 4.647,5.77"
              fill="#57c9d5"
            />
          </svg>
          <svg
            className={`body-svg ${
              partsInput["right_leg"]?.selected ? "selected" : ""
            }`}
            id="right_leg"
            data-part="right_leg"
            onClick={() => onClick("right_leg")}
            xmlns="http://www.w3.org/2000/svg"
            width="80"
            height="250.625"
            viewBox="0 0 80 250.625"
            style={{ display: "block", margin: "6px auto" }}
          >
            <path
              d="m 26.664979,139.7913 0.663,5.99 -4.647,5.77"
              fill="#57c9d5"
            />
          </svg>

          {/* Hands/Feet (small) */}
          <svg
            className={`body-svg ${
              partsInput["left_hand"]?.selected ? "selected" : ""
            }`}
            id="left_hand"
            data-part="left_hand"
            onClick={() => onClick("left_hand")}
            xmlns="http://www.w3.org/2000/svg"
            width="90"
            height="38.938"
            viewBox="0 0 90 38.938"
            style={{ display: "block", margin: "6px auto" }}
          >
            <path d="m 21.255,-0.00198191 2.88,6.90000201" fill="#57c9d5" />
          </svg>
          <svg
            className={`body-svg ${
              partsInput["right_hand"]?.selected ? "selected" : ""
            }`}
            id="right_hand"
            data-part="right_hand"
            onClick={() => onClick("right_hand")}
            xmlns="http://www.w3.org/2000/svg"
            width="90"
            height="38.938"
            viewBox="0 0 90 38.938"
            style={{ display: "block", margin: "6px auto" }}
          >
            <path d="m 13.793386,-0.00198533 -2.88,6.90000163" fill="#57c9d5" />
          </svg>

          <svg
            className={`body-svg ${
              partsInput["left_foot"]?.selected ? "selected" : ""
            }`}
            id="left_foot"
            data-part="left_foot"
            onClick={() => onClick("left_foot")}
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="30"
            viewBox="0 0 30 30"
            style={{ display: "block", margin: "6px auto" }}
          >
            <path
              d="m 19.558357,1.92821 c -22.1993328,20.55867 -11.0996668,10.27933 0,0 z"
              fill="#57c9d5"
            />
          </svg>
          <svg
            className={`body-svg ${
              partsInput["right_foot"]?.selected ? "selected" : ""
            }`}
            id="right_foot"
            data-part="right_foot"
            onClick={() => onClick("right_foot")}
            xmlns="http://www.w3.org/2000/svg"
            width="90"
            height="38.938"
            viewBox="0 0 90 38.938"
            style={{ display: "block", margin: "6px auto" }}
          >
            <path
              d="m 11.723492,2.35897 c -40.202667,20.558 -20.1013335,10.279 0,0 z"
              fill="#57c9d5"
            />
          </svg>
        </div>
      </div>

      <div style={{ textAlign: "center" }}>
        <div style={{ marginBottom: 6, fontWeight: 600 }}>Back</div>
        <div style={{ width: 220, position: "relative" }}>
          {/* For the back view we reuse same shapes but map clicks to the same logical parts */}
          <svg
            className={`body-svg ${
              partsInput["head"]?.selected ? "selected" : ""
            }`}
            id="head_back"
            data-part="head"
            onClick={() => onClick("head")}
            xmlns="http://www.w3.org/2000/svg"
            width="56.594"
            height="95.031"
            viewBox="0 0 56.594 95.031"
            style={{
              display: "block",
              margin: "0 auto",
              transform: "scaleX(-1)",
            }}
          >
            <path
              d="M15.92 68.5l8.8 12.546 3.97 13.984-9.254-7.38-4.622-15.848zm27.1 0l-8.8 12.546-3.976 13.988 9.254-7.38 4.622-15.848zm6.11-27.775l.108-11.775-21.16-14.742L8.123 26.133 8.09 40.19l-3.24.215 1.462 9.732 5.208 1.81 2.36 11.63 9.72 11.018 10.856-.324 9.56-10.37 1.918-11.952 5.207-1.81 1.342-9.517z"
              fill="#57c9d5"
            />
          </svg>

          <svg
            className={`body-svg ${
              partsInput["left_shoulder"]?.selected ? "selected" : ""
            }`}
            id="left_shoulder_back"
            data-part="left_shoulder"
            onClick={() => onClick("left_shoulder")}
            xmlns="http://www.w3.org/2000/svg"
            width="109.532"
            height="46.594"
            viewBox="0 0 109.532 46.594"
            style={{
              display: "block",
              margin: "6px auto",
              transform: "scaleX(-1)",
            }}
          >
            <path
              d="m 38.244,-0.004 1.98,9.232 -11.653,2.857 -7.474,-2.637 z"
              fill="#57c9d5"
            />
          </svg>

          <svg
            className={`body-svg ${
              partsInput["right_shoulder"]?.selected ? "selected" : ""
            }`}
            id="right_shoulder_back"
            data-part="right_shoulder"
            onClick={() => onClick("right_shoulder")}
            xmlns="http://www.w3.org/2000/svg"
            width="109.532"
            height="46.594"
            viewBox="0 0 109.532 46.594"
            style={{
              display: "block",
              margin: "6px auto",
              transform: "scaleX(-1)",
            }}
          >
            <path
              d="m 3.2759972,-0.004 -1.98,9.232 11.6529998,2.857 7.473999,-2.637 z"
              fill="#57c9d5"
            />
          </svg>

          <svg
            className={`body-svg ${
              partsInput["stomach"]?.selected ? "selected" : ""
            }`}
            id="chest_back"
            data-part="stomach"
            onClick={() => onClick("stomach")}
            xmlns="http://www.w3.org/2000/svg"
            width="86.594"
            height="45.063"
            viewBox="0 0 86.594 45.063"
            style={{
              display: "block",
              margin: "6px auto",
              transform: "scaleX(-1)",
            }}
          >
            <path
              d="M19.32 0l-9.225 16.488-10.1 5.056 6.15 4.836 4.832 14.07 11.2 4.616 17.85-8.828-4.452-34.7z"
              fill="#57c9d5"
            />
          </svg>

          <svg
            className={`body-svg ${
              partsInput["left_leg"]?.selected ? "selected" : ""
            }`}
            id="left_leg_back"
            data-part="left_leg"
            onClick={() => onClick("left_leg")}
            xmlns="http://www.w3.org/2000/svg"
            width="93.626"
            height="250.625"
            viewBox="0 0 93.626 250.625"
            style={{
              display: "block",
              margin: "6px auto",
              transform: "scaleX(-1)",
            }}
          >
            <path
              d="m 18.00179,139.99461 -0.664,5.99 4.647,5.77"
              fill="#57c9d5"
            />
          </svg>

          <svg
            className={`body-svg ${
              partsInput["right_leg"]?.selected ? "selected" : ""
            }`}
            id="right_leg_back"
            data-part="right_leg"
            onClick={() => onClick("right_leg")}
            xmlns="http://www.w3.org/2000/svg"
            width="80"
            height="250.625"
            viewBox="0 0 80 250.625"
            style={{
              display: "block",
              margin: "6px auto",
              transform: "scaleX(-1)",
            }}
          >
            <path
              d="m 26.664979,139.7913 0.663,5.99 -4.647,5.77"
              fill="#57c9d5"
            />
          </svg>

          {/* Back arms */}
          <svg
            className={`body-svg ${
              partsInput["left_arm"]?.selected ? "selected" : ""
            }`}
            id="left_arm_back"
            data-part="left_arm"
            onClick={() => onClick("left_arm")}
            xmlns="http://www.w3.org/2000/svg"
            width="156.344"
            height="119.25"
            viewBox="0 0 156.344 119.25"
            style={{
              display: "block",
              margin: "6px auto",
              transform: "scaleX(-1)",
            }}
          >
            <path
              d="m21.12,56.5a1.678,1.678 0 0 1 -0.427,0.33l0.935,8.224l12.977,-13.89l1.2,-8.958"
              fill="#57c9d5"
            />
          </svg>

          <svg
            className={`body-svg ${
              partsInput["right_arm"]?.selected ? "selected" : ""
            }`}
            id="right_arm_back"
            data-part="right_arm"
            onClick={() => onClick("right_arm")}
            xmlns="http://www.w3.org/2000/svg"
            width="156.344"
            height="119.25"
            viewBox="0 0 156.344 119.25"
            style={{
              display: "block",
              margin: "6px auto",
              transform: "scaleX(-1)",
            }}
          >
            <path
              d="m 18.997,56.5 a 1.678,1.678 0 0 0 0.427,0.33"
              fill="#57c9d5"
            />
          </svg>

          {/* Back hands/feet */}
          <svg
            className={`body-svg ${
              partsInput["left_hand"]?.selected ? "selected" : ""
            }`}
            id="left_hand_back"
            data-part="left_hand"
            onClick={() => onClick("left_hand")}
            xmlns="http://www.w3.org/2000/svg"
            width="90"
            height="38.938"
            viewBox="0 0 90 38.938"
            style={{
              display: "block",
              margin: "6px auto",
              transform: "scaleX(-1)",
            }}
          >
            <path d="m 21.255,-0.00198191 2.88,6.90000201" fill="#57c9d5" />
          </svg>

          <svg
            className={`body-svg ${
              partsInput["right_hand"]?.selected ? "selected" : ""
            }`}
            id="right_hand_back"
            data-part="right_hand"
            onClick={() => onClick("right_hand")}
            xmlns="http://www.w3.org/2000/svg"
            width="90"
            height="38.938"
            viewBox="0 0 90 38.938"
            style={{
              display: "block",
              margin: "6px auto",
              transform: "scaleX(-1)",
            }}
          >
            <path d="m 13.793386,-0.00198533 -2.88,6.90000163" fill="#57c9d5" />
          </svg>

          <svg
            className={`body-svg ${
              partsInput["left_foot"]?.selected ? "selected" : ""
            }`}
            id="left_foot_back"
            data-part="left_foot"
            onClick={() => onClick("left_foot")}
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="30"
            viewBox="0 0 30 30"
            style={{
              display: "block",
              margin: "6px auto",
              transform: "scaleX(-1)",
            }}
          >
            <path
              d="m 19.558357,1.92821 c -22.1993328,20.55867 -11.0996668,10.27933 0,0 z"
              fill="#57c9d5"
            />
          </svg>

          <svg
            className={`body-svg ${
              partsInput["right_foot"]?.selected ? "selected" : ""
            }`}
            id="right_foot_back"
            data-part="right_foot"
            onClick={() => onClick("right_foot")}
            xmlns="http://www.w3.org/2000/svg"
            width="90"
            height="38.938"
            viewBox="0 0 90 38.938"
            style={{
              display: "block",
              margin: "6px auto",
              transform: "scaleX(-1)",
            }}
          >
            <path
              d="m 11.723492,2.35897 c -40.202667,20.558 -20.1013335,10.279 0,0 z"
              fill="#57c9d5"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
