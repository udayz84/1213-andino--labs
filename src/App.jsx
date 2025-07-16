import React, { useState } from "react";
import './App.css';

function App() {
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [userInterest, setUserInterest] = useState('');
  const [showResult, setShowResult] = useState(false);

  const careers = {
    DataScience: {
      description: "Analyze data to uncover insights using tools like Python, R, and SQL.and learn basics about those languages and be sure to be consistent consistent is the key here.",
      skills: ["Python", "Statistics", "SQL", "Data Visualization", "Machine Learning"],
      resources: ["Coursera - Data Science", "Kaggle", "DataCamp"]
    },
    MachineLearning: {
      description: "Build models that learn from data to make predictions or decisions. And be passionate about learning and consistency is the key here.make sure to be consistent.",
      skills: ["Python", "Linear Algebra", "Neural Networks", "TensorFlow", "Scikit-learn"],
      resources: ["Coursera - ML by Andrew Ng", "Fast.ai", "Google ML Crash Course"]
    },
    DSA: {
      description: "Master data structures and algorithms for technical interviews and system design. learn basics about those languages and be sure to be consistent consistent is the key here.",
      skills: ["Arrays", "Linked Lists", "Trees", "Dynamic Programming", "Graphs"],
      resources: ["LeetCode", "GeeksforGeeks", "Codeforces"]
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (userInterest.toLowerCase().includes("data")) {
      setSelectedCareer("DataScience");
    } else if (userInterest.toLowerCase().includes("machine")) {
      setSelectedCareer("MachineLearning");
    } else if (userInterest.toLowerCase().includes("algorithm") || userInterest.toLowerCase().includes("problem")) {
      setSelectedCareer("DSA");
    } else {
      setSelectedCareer(null);
    }
    setShowResult(true);
  };

  return (
    <div className="container">
      <h1>Career Guidance Platform</h1>
      <p>Tailor your career path with personalization</p>

      <h3>Available Career Choices:</h3>
      <ul>
        <li>Data Science</li>
        <li>Machine Learning</li>
        <li>problem Solving</li>
        <li>Cyber security</li>
        <li>Internet of things(IOT)</li>
        <li>Data Structures and Algorithms (DSA)  and many more.....</li>
        
      </ul>

      <hr />

      <form onSubmit={handleFormSubmit}>
        <label htmlFor="interest">What are you interested in? Please enter your intersts and strengths</label><br />
        <input
          type="text"
          id="interest"
          value={userInterest}
          onChange={(e) => setUserInterest(e.target.value)}
          placeholder="e.g., I like solving problems"
        />
        <br />
        <button type="submit">Suggest Career</button>
      </form>

      {showResult && (
        <div className="result">
          <h3>Recommended Career Path:</h3>
          {selectedCareer ? (
            <div>
              <h4>{selectedCareer.replace(/([A-Z])/g, ' $1').trim()}</h4>
              <p>{careers[selectedCareer].description}</p>
              <strong>Key Skills:</strong>
              <ul>
                {careers[selectedCareer].skills.map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
              <strong>Top Resources:</strong>
              <ul>
                {careers[selectedCareer].resources.map((res, index) => (
                  <li key={index}><a href="https://www.coursera.org/courseraplus?utm_medium=sem&utm_source=bg&utm_campaign=b2c_india_x_coursera_ftcof_courseraplus_cx_dr_bau_bg_pmax_bd_in_all_m_x_25-05_x&campaignid=663463265&adgroupid=1246847535053540&device=c&keyword=www.coursera.org&matchtype=b&network=o&devicemodel=&adposition=&creativeid=77928103998631&adgroup=b2c_india_x_coursera_cx_bau_bg_in_x_x_npl-sr-thm_x_hyb_x_x_courseraplus_x&querystring=coursera%20ml%20course&targetid=kwd-2329727700942029:loc-90&bidmatchtype=bb&extensionid=&msclkid=60b6b1a873b61750e2edd9dff3265a48&utm_term=www.coursera.org&utm_content=b2c_india_x_coursera_cx_bau_bg_in_x_x_npl-sr-thm_x_hyb_x_x_courseraplus_x">{res}</a></li>
                ))}
              </ul>
            </div>
          ) : (
            <p>Sorry, we could not match your interest. Try using keywords like "data", "machine", or "algorithm".</p>
          )}
        </div>
      )}

      
    </div>
  );
}

export default App;
