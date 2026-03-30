import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { auth } from './config';

const googleProvider = new GoogleAuthProvider();

export const authService = {
  register: async (email, password, name) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    if (name) {
      await updateProfile(userCredential.user, { displayName: name });
    }
    const token = await userCredential.user.getIdToken(true);
    const tokenResult = await userCredential.user.getIdTokenResult();
    const isAdmin = tokenResult.claims.admin === true;
    return {
      user: {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        name: userCredential.user.displayName || name,
        isAdmin,
      },
      token
    };
  },

  login: async (email, password) => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const token = await userCredential.user.getIdToken(true);
    const tokenResult = await userCredential.user.getIdTokenResult();
    const isAdmin = tokenResult.claims.admin === true;
    return {
      user: {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        name: userCredential.user.displayName,
        isAdmin,
      },
      token
    };
  },

  loginWithGoogle: async () => {
    const userCredential = await signInWithPopup(auth, googleProvider);
    // Force refresh to get latest claims
    const token = await userCredential.user.getIdToken(true);
    // Get token result to check claims
    const tokenResult = await userCredential.user.getIdTokenResult();
    const isAdmin = tokenResult.claims.admin === true;
    return {
      user: {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        name: userCredential.user.displayName,
        photoURL: userCredential.user.photoURL,
        isAdmin,
      },
      token
    };
  },

  logout: async () => {
    await signOut(auth);
  },

  onAuthChange: (callback) => {
    return onAuthStateChanged(auth, async (user) => {
      if (user) {
        // Force refresh to get latest claims
        const token = await user.getIdToken(true);
        const tokenResult = await user.getIdTokenResult();
        const isAdmin = tokenResult.claims.admin === true;
        callback({
          user: {
            uid: user.uid,
            email: user.email,
            name: user.displayName,
            photoURL: user.photoURL,
            isAdmin,
          },
          token
        });
      } else {
        callback(null);
      }
    });
  },

  getCurrentUser: () => {
    return auth.currentUser;
  }
};
