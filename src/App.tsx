import { useEffect, useState } from 'react'
import './App.css'
import Card from './components/Card';
import { menuItems, type RabbitData } from './components/apis';

function App() {
    const [rabbitData, setRabbitData] = useState<RabbitData[]>([]);
    const [selectedRabbit, setSelectedRabbit] = useState<number>(1);
    const [selectedMenuItems, setSelectedMenuItems] = useState<string[]>([]);

    useEffect(() => {
        (async () => {
            const response = await fetch(`https://ssr-sandbox.mching.dev/api/getRabbits`);

            const data = await response.json();
            setRabbitData(data);
        })();
    }, []);

    const handleAvatarClick = (event: React.MouseEvent<HTMLDivElement>) => {
        setSelectedRabbit(+event.currentTarget.id);
    };

    const handleMenuItemChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.checked) {
            setSelectedMenuItems([...selectedMenuItems, event.target.value]);
        } else {
            setSelectedMenuItems(selectedMenuItems.filter(item => item !== event.target.value));
        }
    }

    return (
        <div className='bodyWrapper'>
            <div className='cardContainer'>
                <div className='header'>
                    <div className='avatars'>
                        {rabbitData.map(rabbit => (
                            <div
                                id={rabbit.id?.toString()}
                                key={rabbit.id}
                                className={`avatar ${selectedRabbit === rabbit.id ? 'selected' : ''}`}
                                onClick={handleAvatarClick}
                            >
                                <img src={rabbit.imgurl} alt={rabbit.name} />
                            </div>
                        ))}
                    </div>
                    <div className='menu'>
                        {menuItems.map(item => (
                            <div key={item} className='menuItem'>
                                <input
                                    id={item}
                                    name={item}
                                    type="checkbox"
                                    value={item}
                                    onChange={handleMenuItemChange}
                                />
                                <label htmlFor={item}> {item.replace(item.charAt(0), item.charAt(0).toUpperCase())}</label><br />
                            </div>
                        ))}
                    </div>
                </div>
                <Card key={selectedRabbit} rabbitId={selectedRabbit} menuItems={selectedMenuItems} />
            </div>
        </div>
    )
}

export default App;