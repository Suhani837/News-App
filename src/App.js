
import './App.css';

import React, { Component } from 'react'
import Navbar from './components/Navbar';
import News from './components/News';
import { BrowserRouter, Routes, Route} from "react-router";
import LoadingBar from "react-top-loading-bar";

export default class App extends Component {
  apiKey = "0cf0543b4ced46d68b0ab3c986cf5fdd";
  state = {
    progress:10
  }
  setProgress = (progress) => {
    this.setState({progress: progress})
  }
  render() {
    return (
      <div>
        <BrowserRouter>
        <LoadingBar
        color="#f11946"
        progress={this.state.progress}
        // onLoaderFinished={() => setProgress(0)}
      />
          <Navbar/>
          <Routes>
            
            <Route exact path="/" element={<News setProgress = {this.setProgress} apiKey={this.apiKey} key="general" pageSize={12} country="us" category = "general"/>} />
            <Route exact path="/business" element={<News setProgress = {this.setProgress} apiKey={this.apiKey} key="business" pageSize={12} country="us" category = "business"/>} />
            <Route exact path="/entertainment" element={<News setProgress = {this.setProgress} apiKey={this.apiKey} key="entertainment" pageSize={12} country="us" category = "entertainment"/>} />
            <Route exact path="/general" element={<News setProgress = {this.setProgress} apiKey={this.apiKey} key="general" pageSize={12} country="us" category = "general"/>} />
            <Route exact path="/health" element={<News setProgress = {this.setProgress} apiKey={this.apiKey} key="health" pageSize={12} country="us" category = "health"/>} />
            <Route exact path="/science" element={<News setProgress = {this.setProgress} apiKey={this.apiKey} key="science" pageSize={12} country="us" category = "science"/>} />
            <Route exact path="/sports" element={<News setProgress = {this.setProgress} apiKey={this.apiKey} key="sports" pageSize={12} country="us" category = "sports"/>} />
            <Route exact path="/technology" element={<News setProgress = {this.setProgress} apiKey={this.apiKey} key="technology" pageSize={12} country="us" category = "technology"/>} />
          </Routes>
        </BrowserRouter>
      </div>
    )
  }
}
