import './scss/app.scss'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import routes from "./route/routes.ts";
import ErrorBoundary from "antd/es/alert/ErrorBoundary";

function App() {

  return (
    <ErrorBoundary>
        <Router>
            <Routes>
                {
                    routes.map((route) =>
                        <Route path={route.path} element={<route.element/>} />)
                }
            </Routes>
        </Router>
    </ErrorBoundary>
  )
}

export default App
