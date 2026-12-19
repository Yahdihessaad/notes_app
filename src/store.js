import { legacy_createStore as createStore } from "redux";
import notereducer from "./reducer";
const store = createStore(notereducer);
export default store ;
