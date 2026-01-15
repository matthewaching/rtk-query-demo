export type RabbitData = {
    id?: number,
    age?: number,
    breed?: string,
    imgurl?: string,
    name?: string,
    preferences?: { food: string, preference: boolean }[],
    notes?: Note[]
};

export type Note = {
    id: number;
    rabbitId: number;
    note: string;
}

export const menuItems = ["romaine", "spinach", "cucumber", "banana", "cilantro", "parsley"];