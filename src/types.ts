export interface Restaurant {
    id: string;
    name: string;
    description: string;
    category: string;
    mapLink: string;
    isOwnerChoice: boolean;
    imageURL?: string;
    lat: number;
    lng: number;
}

export interface Vote {
    timestamp: string;
    restaurantName: string;
    voterName?: string;
}

export interface RestaurantWithVotes extends Restaurant {
    voteCount: number;
}
