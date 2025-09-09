import './App.css';
import Header from './components/HeaderComponents/Header';
import ApplicationSearchContainer from './containers/application-search-header-container/ApplicationSearchContainer';
import SideBarContainer from './containers/SideBar-container/SideBarContainer';

function App() {
  return (
      <div className="whole_container">
        <Header/>

       <aside >
          <SideBarContainer/>
        </aside>
         <div className="main_content">
          <ApplicationSearchContainer/>
         </div>
     
    </div>
  );
}

export default App;
