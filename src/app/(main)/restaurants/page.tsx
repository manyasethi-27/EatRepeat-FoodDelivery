import { RestaurantFilters } from "@/components/restaurants/filters";
import { RestaurantList } from "@/components/restaurants/restaurant-list";

export default function RestaurantsPage() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-8">
            <div className="flex gap-8">
                <RestaurantFilters />
                <RestaurantList />
            </div>
        </div>
    );
}
