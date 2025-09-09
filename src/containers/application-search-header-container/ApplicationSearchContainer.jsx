import ApplicationSearchHeader from "../../components/application-search-hedaer-component/ApplicationSearchHeader";
import ApplicationSearchBar from "../../widgets/application-search-bar-componet/ApplicationSearchBar";
import styles from "../application-search-header-container/ApplicationSearchContainer.module.css";

const ApplicationSearchContainer = () => {

  
  return (
    <div
      id="application_search_container"
      className={styles.application_search_container}
    >
      <ApplicationSearchHeader />

      <ApplicationSearchBar placeholderText="Search for Application" />
      
    </div>
    
  );
};

export default ApplicationSearchContainer;