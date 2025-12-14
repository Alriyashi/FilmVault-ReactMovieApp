import React from "react";
import { useState } from "react";
import genreids from "../Utility/Genre";
import { useEffect } from "react";

function WatchList({ watchlist, handleRemoveFromWatchList, setWatchlist }) {
  const [search, setSearch] = useState("");
  const [generList, setGenerList] = useState(["All Geners"]);
  const [currGenre, setCurrGenre] = useState("All Geners");

  let handleSearch = (e) => {
    setSearch(e.target.value);
  };

  let handleFilter = (genre) => {
    setCurrGenre(genre);
  };

  let sortIncreasing = () => {
    let sortedIncreasing = watchlist.sort((movieA, movieB) => {
      return movieA.vote_average - movieB.vote_average;
    });
    setWatchlist([...sortedIncreasing]);
  };

  let sortDecreasing = () => {
    let sortedDecreasing = watchlist.sort((movieA, movieB) => {
      return movieB.vote_average - movieA.vote_average;
    });
    setWatchlist([...sortedDecreasing]);
  };

  useEffect(() => {
    let temp = watchlist.map((movieObj) => {
      return genreids[movieObj.genre_ids[0]];
    });
    temp = new Set(temp);
    setGenerList(["All Geners", ...temp]);
    console.log(temp);
  }, [watchlist]);

  return (
    <>
      <div className="flex justify-center m-4 flex-wrap gap-4 ">
        {generList.map((genre) => {
          return (
            <div
              key={genre}
              onClick={() => handleFilter(genre)}
              className={
                currGenre == genre
                  ? "flex justify-center items-center h-[3rem] w-[9rem] bg-blue-400 rounded-xl text-white font-bold"
                  : "flex justify-center items-center h-[3rem] w-[9rem] bg-gray-400 rounded-xl text-white font-bold"
              }
            >
              {genre}
            </div>
          );
        })}
      </div>

      <div className="flex justify-center my-4">
        <input
          onChange={handleSearch}
          value={search}
          className="bg-gray-200 px-5  outline-none h-[3rem] w-[18em]"
          type="text"
          placeholder="Search for Movies"
        />
      </div>

      <div className="overflow-hidden rounded-lg border border-gray-200 border-b-4  mx-6">
        <table className="w-full ">
          <thead className="border-b-2">
            <tr>
              <th>Name</th>

              <th className="flex justify-center">
                <div onClick={sortIncreasing} className="p-2">
                  <i className="fa-solid fa-arrow-up"></i>
                </div>
                <div className="p-2">Rating</div>
                <div onClick={sortDecreasing} className="p-2">
                  <i className="fa-solid fa-arrow-down"></i>
                </div>
              </th>

              <th>Popularity</th>

              <th>Genre</th>
            </tr>
          </thead>

          <tbody>
            {watchlist
              .filter((movieObj) => {
                if (currGenre == "All Geners") {
                  return true;
                } else {
                  return genreids[movieObj.genre_ids[0]] == currGenre;
                }
              })
              .filter((movieObj) => {
                return movieObj.title
                  .toLowerCase()
                  .includes(search.toLowerCase());
              })
              .map((movieObj) => {
                return (
                  <tr key={movieObj.id} className="border-b-2">
                    <td className="flex items-center px-6 py-4">
                      <img
                        className="h-[6rem] w-[10rem] "
                        src={`https://image.tmdb.org/t/p/original/${movieObj.poster_path}`}
                      />
                      <div className="px-6 py-4 text-center">
                        {" "}
                        {movieObj.title}
                      </div>
                    </td>

                    <td className="px-6 py-4 text-center">
                      {movieObj.vote_average}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {movieObj.popularity}
                    </td>

                    <td className="px-6 py-4 text-center">
                      {genreids[movieObj.genre_ids[0]]}
                    </td>

                    <td
                      onClick={() => handleRemoveFromWatchList(movieObj)}
                      className="text-red-500"
                    >
                      Delete
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default WatchList;
