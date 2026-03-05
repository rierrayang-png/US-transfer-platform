"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { University } from "../../lib/types";
import { User } from "@supabase/supabase-js";

interface Favourite {
  university_id: string;
  universities: University;
}

export default function FavouritesPage() {
  const [favourites, setFavourites] = useState<Favourite[]>([]);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    async function fetchFavourites(userId: string) {
      const { data, error } = await supabase
        .from("favourites")
        .select(`
          university_id,
          universities (
            id,
            name,
            state,
            min_gpa,
            type,
            accepts_transfer,
            intl_transfer,
            transfer_url
          )
        `)
        .eq("user_id", userId);

      console.log("Favourites data:", data);
      console.log("Favourites error:", error);

      setFavourites(data || []);
    }

    async function loadUser() {
      const { data } = await supabase.auth.getUser();

      if (data.user) {
        setUser(data.user);
        fetchFavourites(data.user.id);
      }
    }

    loadUser();
  }, []);

  if (!user) {
    return (
      <div className="p-10">
        <h1 className="text-3xl font-bold">
          Please log in to see your favourites.
        </h1>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50 p-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">
          My Favourites ⭐
        </h1>

        {favourites.length === 0 && (
          <p>No favourites yet.</p>
        )}

        <div className="grid gap-6">
          {favourites.map((fav) => (
            <div
              key={fav.university_id}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-2xl font-semibold text-gray-800">
                  {fav.universities.name}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-gray-700 mt-2">
                <p className="flex items-center gap-2">
                  <span className="text-xl">📍</span>
                  <span className="font-semibold text-pink-600">State:</span> {fav.universities.state}
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-xl">🎓</span>
                  <span className="font-semibold text-pink-600">Min GPA:</span> {fav.universities.min_gpa}
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-xl">🏛️</span>
                  <span className="font-semibold text-pink-600">Institution Type:</span> {fav.universities.type || "N/A"}
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-xl">📊</span>
                  <span className="font-semibold text-pink-600">Accepts Transfer:</span>{" "}
                  {fav.universities.accepts_transfer ? "✅ Yes" : "❌ No"}
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-xl">🌍</span>
                  <span className="font-semibold text-pink-600">International Transfer:</span>{" "}
                  {fav.universities.intl_transfer ? "🌐 Yes" : "❌ No"}
                </p>
                {fav.universities.transfer_url && (
                  <div className="md:col-span-2 mt-2">
                    <a
                      href={fav.universities.transfer_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-95 transition-all font-medium"
                    >
                      <span>Official Transfer Page</span>
                      <span className="text-lg">↗️</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
