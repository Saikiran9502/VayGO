import { useState, useEffect } from 'react';
import { FaSearch, FaExclamationTriangle, FaCheckCircle, FaInbox, FaSpinner, FaFire } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { reportLostItem, getLostItems } from '../firebase/firestore';

const LostAndFound = () => {
  const { currentUser } = useAuth();
  const [date, setDate] = useState('');
  const [route, setRoute] = useState('');
  const [description, setDescription] = useState('');
  const [contact, setContact] = useState('Email matching my profile');
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [items, setItems] = useState([]);
  const [fetchingItems, setFetchingItems] = useState(true);

  // Load existing lost items from Firestore
  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await getLostItems();
        setItems(data);
      } catch (err) {
        console.error('Firestore fetch error:', err);
      } finally {
        setFetchingItems(false);
      }
    };
    fetch();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    setIsLoading(true);
    try {
      await reportLostItem(currentUser.uid, {
        itemName: description.slice(0, 40),
        description,
        route,
        date,
        contact,
        userEmail: currentUser.email,
      });
      setSubmitted(true);
      // Refresh the list
      const refreshed = await getLostItems();
      setItems(refreshed);
    } catch (err) {
      console.error('Submit error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-12">

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <FaSearch className="text-secondary" /> Lost & Found
          </h1>
          <p className="text-slate-500 mt-1 font-medium text-lg">Report missing items — saved directly to Firebase.</p>
        </div>
        <span className="text-xs font-bold bg-orange-100 text-orange-700 px-4 py-2 rounded-full uppercase tracking-widest flex items-center gap-2">
          <FaFire /> Live Firestore
        </span>
      </div>

      {/* Report Form */}
      <div className="bg-white rounded-[2rem] p-6 lg:p-10 shadow-lg border border-slate-100">
        {!submitted ? (
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl flex items-start gap-3">
              <FaExclamationTriangle className="text-orange-500 mt-1 shrink-0" />
              <div>
                <p className="font-bold text-orange-800 text-sm">Action Notice</p>
                <p className="text-xs text-orange-600 mt-1 leading-relaxed">
                  Please report lost items within 48 hours. Items found by drivers are handed over to the central depot at 9 PM daily.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-extrabold text-slate-700 uppercase tracking-widest mb-2">Ride Date</label>
                <input type="date" required value={date} onChange={e => setDate(e.target.value)}
                  className="block w-full px-4 py-4 border border-slate-200 rounded-2xl bg-slate-50 focus:bg-white text-slate-800 font-bold focus:ring-2 focus:ring-primary focus:border-primary transition-colors appearance-none" />
              </div>
              <div>
                <label className="block text-sm font-extrabold text-slate-700 uppercase tracking-widest mb-2">Trip Route</label>
                <input type="text" placeholder="e.g., Kukatpally to Google" required value={route} onChange={e => setRoute(e.target.value)}
                  className="block w-full px-4 py-4 border border-slate-200 rounded-2xl bg-slate-50 focus:bg-white text-slate-800 font-bold focus:ring-2 focus:ring-primary focus:border-primary transition-colors" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-extrabold text-slate-700 uppercase tracking-widest mb-2">Item Description</label>
              <textarea rows="4" placeholder="Black Dell laptop bag, window seat row 3..." required
                value={description} onChange={e => setDescription(e.target.value)}
                className="block w-full px-4 py-4 border border-slate-200 rounded-2xl bg-slate-50 focus:bg-white text-slate-800 font-bold focus:ring-2 focus:ring-primary focus:border-primary transition-colors" />
            </div>

            <div>
              <label className="block text-sm font-extrabold text-slate-700 uppercase tracking-widest mb-2">Contact Preference</label>
              <select value={contact} onChange={e => setContact(e.target.value)}
                className="block w-full px-4 py-4 border border-slate-200 rounded-2xl bg-slate-50 focus:bg-white text-slate-800 font-bold focus:ring-2 focus:ring-primary focus:border-primary transition-colors">
                <option>Email matching my profile</option>
                <option>Call me on mobile</option>
              </select>
            </div>

            <button type="submit" disabled={isLoading}
              className="w-full flex justify-center items-center gap-3 py-4 border-transparent rounded-full shadow-lg shadow-secondary/30 text-lg font-extrabold text-primary bg-secondary hover:bg-secondary-dark focus:outline-none transition-all btn-animate tracking-wider uppercase disabled:opacity-70">
              {isLoading ? <><FaSpinner className="animate-spin" /> Saving to Firebase...</> : 'Submit Lost Item Report'}
            </button>
          </form>
        ) : (
          <div className="text-center py-12 space-y-6">
            <FaCheckCircle className="text-green-500 text-6xl mx-auto animate-bounce" />
            <h2 className="text-3xl font-extrabold tracking-tight">Report Saved to Firebase!</h2>
            <p className="text-slate-500 font-medium max-w-sm mx-auto">
              Your lost item report is now live in Firestore. Our fleet team will contact you shortly.
            </p>
            <button onClick={() => { setSubmitted(false); setDate(''); setRoute(''); setDescription(''); }}
              className="mt-8 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 px-8 rounded-full transition-colors flex items-center justify-center gap-2 mx-auto uppercase tracking-widest text-sm">
              <FaInbox /> Report Another Item
            </button>
          </div>
        )}
      </div>

      {/* Live Items from Firestore */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50">
          <h2 className="text-xl font-extrabold tracking-tight">Recent Reports — Live from Firestore</h2>
        </div>
        {fetchingItems ? (
          <div className="py-12 flex flex-col items-center gap-4 text-slate-400">
            <FaSpinner className="animate-spin text-3xl text-primary" />
            <p className="font-bold">Loading from Firebase...</p>
          </div>
        ) : items.length === 0 ? (
          <div className="py-12 text-center text-slate-400">
            <FaSearch className="text-4xl mx-auto mb-3 opacity-30" />
            <p className="font-bold">No reports yet</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {items.map((item) => (
              <div key={item.id} className="p-6 flex flex-col sm:flex-row justify-between sm:items-center gap-3 hover:bg-slate-50 transition-colors">
                <div>
                  <p className="font-extrabold text-slate-800">{item.itemName}</p>
                  <p className="text-sm text-slate-500 font-medium mt-1">{item.description}</p>
                  <p className="text-xs text-slate-400 font-bold mt-1 uppercase tracking-widest">{item.route} · {item.date}</p>
                </div>
                <span className={`shrink-0 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-widest ${
                  item.status === 'found' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LostAndFound;
