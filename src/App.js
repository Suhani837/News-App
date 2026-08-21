import "./App.css";

import { useCallback, useState } from "react";
import Navbar from "./components/Navbar";
import News from "./components/News";
import { BrowserRouter, Routes, Route } from "react-router";
import LoadingBar from "react-top-loading-bar";

 const API_KEY = process.env.REACT_APP_NEWS_API_KEY;

export default function App() {
  const [progress, setProgressValue] = useState(10);
  const setProgress = useCallback((value) => {

    
    setProgressValue(value);
  }, []);

  const newsProps = { setProgress, apiKey: API_KEY, pageSize: 12, country: "us" };

  return (
    <div>
      <BrowserRouter>
        <LoadingBar color="#f11946" progress={progress} />
        <Navbar />
        <Routes>
          <Route path="/" element={<News {...newsProps} key="general" category="general" />} />
          <Route path="/business" element={<News {...newsProps} key="business" category="business" />} />
          <Route path="/entertainment" element={<News {...newsProps} key="entertainment" category="entertainment" />} />
          <Route path="/general" element={<News {...newsProps} key="general" category="general" />} />
          <Route path="/health" element={<News {...newsProps} key="health" category="health" />} />
          <Route path="/science" element={<News {...newsProps} key="science" category="science" />} />
          <Route path="/sports" element={<News {...newsProps} key="sports" category="sports" />} />
          <Route path="/technology" element={<News {...newsProps} key="technology" category="technology" />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
