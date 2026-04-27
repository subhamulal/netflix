import pickle
import pandas as pd
import os

BASE_DIR = os.getcwd()

MODELS_DIR = os.path.join(BASE_DIR, "models")

knn = pickle.load(open(os.path.join(MODELS_DIR, "knn_model.pkl"), "rb"))
vectors = pickle.load(open(os.path.join(MODELS_DIR, "vectors.pkl"), "rb"))
new_df = pd.read_pickle(os.path.join(MODELS_DIR, "new_df.pkl"))


def recommend_movies(movie: str):
    movie = movie.strip()

    if movie not in new_df['title'].values:
        return ["Movie not found"]

    movie_index = new_df[new_df['title'] == movie].index[0]
    distances, indices = knn.kneighbors(vectors[movie_index].reshape(1, -1))

    recommendations = [
        new_df.iloc[i].title
        for i in indices[0][1:6]
    ]

    return recommendations