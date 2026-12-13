import { useEffect, useLayoutEffect, useState } from "react";
import parse, { attributesToProps, domToReact } from "html-react-parser";
import applicationMarkup from "./application.html?raw";

const parseOptions = {
  replace(node) {
    if (node.type !== "tag") return;

    if (node.name === "option" && node.attribs.selected !== undefined) {
      delete node.attribs.selected;
      return;
    }

    if (node.name !== "select") return;

    const selectedValues = node.children
      .filter(child => child.type === "tag" && child.name === "option" && child.attribs.selected !== undefined)
      .map(option => option.attribs.value ?? option.children[0]?.data ?? "");
    const props = attributesToProps(node.attribs);
    if (selectedValues.length) props.defaultValue = props.multiple ? selectedValues : selectedValues[0];

    return (
      <select {...props}>
        {domToReact(node.children, parseOptions)}
      </select>
    );
  }
};

export default function App() {
  const [engineError, setEngineError] = useState(null);
  const [selectedChartTarget, setSelectedChartTarget] = useState(null);

  useEffect(() => {
    let cancelled = false;
    import("./astrology-bootstrap.js")
      .then(({ mountAstrologyEngine }) => {
        if (!cancelled && !window.__celestialCosmosMounted) {
          mountAstrologyEngine({ onSelectionChange: setSelectedChartTarget });
        }
      })
      .catch(error => {
        console.error("Unable to start the celestial chart.", error);
        if (!cancelled) setEngineError(error);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useLayoutEffect(() => {
    window.dispatchEvent(new CustomEvent("celestial-chart-selection", {
      detail: selectedChartTarget
    }));
  }, [selectedChartTarget]);

  return (
    <>
      {parse(applicationMarkup, parseOptions)}
      {engineError && (
        <p className="engine-error" role="alert">
          The celestial chart could not start. Reload the page or check the browser console.
        </p>
      )}
    </>
  );
}
