/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from 'react'
import '../App.css'
import { type RabbitData } from './apis';
// import { useGetRabbitByIdQuery } from '../services/rabbit';

const Card = ({ rabbitId, menuItems }: { rabbitId: number, menuItems: string[] }) => {
    const [rabbit, setRabbit] = useState<RabbitData>({});

    useEffect(() => {
        if (rabbitId) {
            (async () => {
                const response = await fetch(`https://ssr-sandbox.mching.dev/api/getRabbitById/${rabbitId}`);
                const data = await response.json();

                setRabbit(data);
            })();
        }
    }, [rabbitId]);

    // useEffect to match dinner preferences
    const fetchedPreferences: { food: string, preference: boolean }[] = rabbit?.preferences || [];
    const likes: string[] = [];
    const dislikes: string[] = [];

    menuItems.forEach((item) => {
        const foundPreference = fetchedPreferences.find(pref => pref.food === item);

        if (foundPreference?.preference) {
            likes.push(item);
        } else {
            dislikes.push(item);
        }
    });

    const matchedPreferences = ({ likes, dislikes });

    const handleNoteChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const changedNoteId = event.target.id;
        const newValue = event.target.value;
        setRabbit(rabbit => ({ ...rabbit, notes: rabbit.notes?.map(note => note.id === +changedNoteId ? { ...note, note: newValue } : note) ?? [] }));
    };

    const updateNotes = async (formData: FormData) => {
        let request = [];
        // console.log(formData);
        for (const [id, value] of formData) {
            request.push({ id: id, note: value });
        }
        // console.log(request);
        await fetch('https://ssr-sandbox.mching.dev/api/updateRabbitNote', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ notes: request }),
            mode: 'no-cors'
        });
    };

    return rabbit && (
        <div className='card'>
            <div className='section picture'>
                <img src={rabbit.imgurl} alt={rabbit.name} className='avatarLarge' />
            </div>
            <div className='section'>
                <label>Name</label>
                <span className='name'>{rabbit.name}</span>
            </div>
            <div className='section'>
                <label>Breed</label>
                <span className='name'>{rabbit.breed}</span>
            </div>
            <div className='section preferences'>
                <label>Dinner Preferences</label>
                <div className='preferencesList'>
                    <div className='likes'>
                        {matchedPreferences?.likes?.map((preference, index) => (
                            <div key={index} className='preference'>✔️ {preference}</div>
                        ))}
                    </div>
                    <div className='dislikes'>
                        {matchedPreferences?.dislikes?.map((preference, index) => (
                            <div key={index} className='preference'>❌ {preference}</div>
                        ))}
                    </div>
                </div>
            </div>
            <div className='description section'>
                <label>Notes</label>
                <form action={updateNotes}>
                <div className='notes' >
                    {rabbit.notes?.map(note => (
                        <input
                            id={note.id.toString()}
                            key={note.id.toString()}
                            name={note.id.toString()}
                            value={note.note}
                            onChange={handleNoteChange}
                        />
                    ))}
                    </div>
                <button type='submit'>Save Note</button>
                </form>
            </div>
        </div>
    )
}

export default Card;