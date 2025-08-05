import { useEffect, useState } from "react";
import "./app.css";

function App() {
  const [users, setUsers] = useState([]);
  const [skip, setSkip] = useState(0);
  const [loading, setLoading] = useState(false);
  const limit = 10;

  useEffect(() => {
    loadUser();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const loadUser = async () => {
    setLoading(true);
    const res = await fetch(
      `https://dummyjson.com/users?limit=${limit}&skip=${skip}`
    );
    const data = await res.json();

    // Dodajemy likes i liked do każdego użytkownika
    const usersWithLikes = data.users.map((user) => ({
      ...user,
      likes: 0,
      liked: false,
    }));

    setUsers((prev) => [...prev, ...usersWithLikes]);
    setSkip((prev) => prev + limit);
    setLoading(false);
  };

  const handleScroll = () => {
    if (
      window.innerHeight + window.scrollY >= document.body.offsetHeight - 100 &&
      !loading
    ) {
      loadUser();
    }
  };

  const toggleLike = (id) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === id
          ? {
              ...user,
              liked: !user.liked,
              likes: user.likes + (user.liked ? -1 : 1),
            }
          : user
      )
    );
  };

  return (
    <div className="w-full min-h-screen   ">
      <h1 className="text-center font-bold text-4xl pt-10 pb-10">
        Użytkownicy
      </h1>

      {users.map((user) => (
        <div
          key={user.id}
          className="flex justify-center border-2 border-amber-200 gap-2.5 mb-5"
        >
          <div className="w-[600px] h-[700px] flex flex-col justify-between rounded-lg shadow-2xl overflow-hidden">
            <div className="flex items-center p-4">
              <img
                src={user.image}
                alt="user_icon"
                className="w-[50px] h-[50px] rounded-full mr-4 object-cover"
              />
              <div>
                <p className="font-semibold text-lg">
                  {user.firstName} {user.lastName}
                </p>
              </div>
            </div>
            <div
              className="flex-grow bg-center bg-contain bg-no-repeat"
              style={{
                backgroundImage: `url(${user.image})`,
              }}
            ></div>

            <div className="flex items-center p-4">
              <button
                onClick={() => toggleLike(user.id)}
                className="text-3xl hover:scale-110 transition"
              >
                {user.liked ? "❤️" : "🤍"}
              </button>
              <span className="text-lg pl-2">{user.likes}</span>
            </div>
          </div>
        </div>
      ))}

      {loading && (
        <p className="text-center text-gray-500 font-medium mb-10">
          Ładowanie...
        </p>
      )}
    </div>
  );
}

export default App;
