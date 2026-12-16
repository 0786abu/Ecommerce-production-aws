import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Mail, MapPin, MessageCircle, Phone, Trash2 } from 'lucide-react';
import { Delete_Contact, Fetch_Contacts } from '../redux/action/contactAction';
import AdminLayout from './AdminLayout';
import { dateLabel, DeleteDialog, EmptyState, panelClass, SearchField } from './adminUi';

const Contacts = () => {
  const dispatch = useDispatch();
  const { contacts = [], contactloading, createloading } = useSelector((state) => state.Contact);
  const [query, setQuery] = useState('');
  const [deleteItem, setDeleteItem] = useState(null);
  useEffect(() => { dispatch(Fetch_Contacts()); }, [dispatch]);
  const filtered = useMemo(() => contacts.filter((item) => `${item.name} ${item.email} ${item.message}`.toLowerCase().includes(query.toLowerCase())), [contacts, query]);
  const remove = async () => { await dispatch(Delete_Contact(deleteItem._id)); setDeleteItem(null); };

  return <AdminLayout title="Contacts" subtitle="Read and manage messages from your customers.">
    <section className={panelClass}><div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#eef1ed] p-5"><div><h2 className="text-base font-semibold text-[#2b392e]">Inbox <span className="text-sm font-normal text-[#9da99e]">({filtered.length})</span></h2><p className="mt-1 text-xs text-[#9ba79d]">Every conversation in one place</p></div><div className="w-full sm:w-64"><SearchField value={query} onChange={setQuery} placeholder="Search messages" /></div></div>
      {contactloading && !contacts.length ? <div className="p-10 text-center text-sm text-[#8b9a8e]">Loading messages...</div> : !filtered.length ? <EmptyState title="No messages found" description="Incoming contact messages will appear here." /> : <div className="grid gap-4 p-4 md:grid-cols-2 xl:grid-cols-3 sm:p-5">{filtered.map((item) => <article key={item._id} className="flex min-w-0 flex-col rounded-[18px] border border-[#e9eee9] bg-[#fbfcfb] p-5 transition hover:border-[#cde5d3] hover:shadow-[0_8px_25px_rgba(25,70,38,0.05)]"><div className="flex items-start justify-between gap-2"><div className="flex min-w-0 items-center gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#e4f3e9] text-sm font-bold text-[#168856]">{(item.name || 'C').charAt(0)}</span><div className="min-w-0"><h3 className="truncate text-sm font-semibold text-[#2b4333]">{item.name}</h3><p className="mt-0.5 text-[11px] text-[#a4afa6]">{dateLabel(item.createdAt)}</p></div></div><button type="button" onClick={() => setDeleteItem(item)} aria-label={`Delete message from ${item.name}`} title="Delete message" className="rounded-lg p-2 text-[#b48c87] hover:bg-[#fff1ef] hover:text-[#b8554e]"><Trash2 size={16} /></button></div><p className="mt-5 flex-1 whitespace-pre-line rounded-xl bg-white p-4 text-sm leading-6 text-[#65776a]"><MessageCircle size={16} className="mb-2 text-[#168a59]" />{item.message}</p><div className="mt-5 space-y-2 text-xs text-[#87968a]"><a href={`mailto:${item.email}`} className="flex min-w-0 items-center gap-2 hover:text-[#168a59]"><Mail size={14} /><span className="truncate">{item.email}</span></a>{item.phone && <a href={`tel:${item.phone}`} className="flex items-center gap-2 hover:text-[#168a59]"><Phone size={14} />{item.phone}</a>}{item.address && <p className="flex items-start gap-2"><MapPin size={14} className="shrink-0" />{item.address}</p>}</div></article>)}</div>}
    </section>
    <DeleteDialog item={deleteItem ? `the message from ${deleteItem.name}` : null} label="message" busy={createloading} onCancel={() => setDeleteItem(null)} onConfirm={remove} />
  </AdminLayout>;
};

export default Contacts;
