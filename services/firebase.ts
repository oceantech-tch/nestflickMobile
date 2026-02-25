import { addDoc, collection, doc, getDocs, increment, limit, orderBy, query, serverTimestamp, updateDoc, where } from "firebase/firestore";
import { db } from "../firebaseConfig";
// Track user query

export const updateSearchCount = async (queryText: string, movie: Movie) => {
    try {
        const normalizedTerm = queryText.toLowerCase().trim();
        const movieRef = collection(db, "movies");

        const q = query(movieRef, where("searchTerm", "==", normalizedTerm));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
            const existingDoc = querySnapshot.docs[0];
            const docRef = doc(db, "movies", existingDoc.id);
            await updateDoc(docRef, {
                count: increment(1),
                lastUpdated: serverTimestamp()
            });
            console.log(`Incremented count for ${normalizedTerm}`);
        } else {
            await addDoc(movieRef, {
                searchTerm: normalizedTerm,
                movie_id: movie?.id,
                poster_uri: `https://image.tmdb.org/t/p/w500${movie?.poster_path}`,
                title: movie?.title,
                count: 1,
                createdAt: serverTimestamp()
            });
            console.log(`Initial record created for: ${normalizedTerm}`);
        }      
    } catch (err) {
        console.error("Firestore updateSearchCount error:", err);
        throw err;
    }
};

export const getTrendingMovies = async (): Promise<TrendingMovie[] | undefined> => {
    try {
        const movieRef = collection(db, "movies");
        const q = query(movieRef, orderBy("count", "desc"), limit(5));
        const querySnapshot = await getDocs(q);
        if (querySnapshot.empty) return [];

        const trending: TrendingMovie[] = querySnapshot.docs.map(d => {
            const data: any = d.data();
            return {
                searchTerm: data.searchTerm || "",
                movie_id: Number(data.movie_id) || Number(data.movieId) || 0,
                title: data.title || "",
                count: Number(data.count) || 0,
                poster_url: data.poster_url || data.poster_uri || (data.poster_path ? `https://image.tmdb.org/t/p/w500${data.poster_path}` : "")
            } as TrendingMovie;
        });

        return trending;
    } catch (err) {
        console.log(err);
        return undefined;
    }
}