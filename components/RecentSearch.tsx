import { GoX } from "react-icons/go"; 

export default function RecentSearch(search: String) {
    return (
        <div>
            <GoX />
            <h1>{search}</h1>
        </div>
    );
}