import {useState} from 'react';
import {useAuth, useFetch} from 'react-admin-base';
import {Breadcrumb} from 'react-admin-base-tabler';
import {Alert, Button, Form, FormGroup, Input, Label, Table} from 'reactstrap';

export default function CatalogPage({endpoint = '/typelanguage', title = 'Languages'}) {
    const [api] = useAuth();
    const [page, , loadError, reload] = useFetch(`${endpoint}?itemPerPage=1000`);
    const [languages] = useFetch(endpoint === '/typelanguage' ? null : '/typelanguage?itemPerPage=1000');
    const [item, setItem] = useState(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState(null);
    async function save(event) {
        event.preventDefault(); setBusy(true); setError(null);
        try {
            if (item.id) await api.tokenized.patch(`${endpoint}/${item.id}`, item);
            else await api.tokenized.put(endpoint, item);
            setItem(null); reload();
        } catch (e) { setError(e.message); } finally { setBusy(false); }
    }
    async function remove(id) {
        if (!window.confirm('Delete this item?')) return;
        try { await api.tokenized.delete(`${endpoint}/${id}`); reload(); } catch (e) { setError(e.message); }
    }
    return <Breadcrumb title={title} data={[{href: '', name: title}]}>
        {(error || loadError) && <Alert color="danger">{error || loadError.message}</Alert>}
        <Button color="primary" onClick={() => setItem({name: '', code: '', active: true})}>Add</Button>
        {item && <Form onSubmit={save} className="my-3">
            <FormGroup><Label htmlFor="catalog-name">Name</Label><Input id="catalog-name" required value={item.name || ''} onChange={e => setItem({...item, name: e.target.value})}/></FormGroup>
            {endpoint === '/typelanguage' ? <>
                <FormGroup><Label htmlFor="catalog-code">Code</Label><Input id="catalog-code" required maxLength={32} value={item.code || ''} onChange={e => setItem({...item, code: e.target.value})}/></FormGroup>
                <FormGroup check><Label check><Input type="checkbox" checked={!!item.rtl} onChange={e => setItem({...item, rtl: e.target.checked})}/> Right to left</Label></FormGroup>
            </> : <FormGroup><Label htmlFor="catalog-lang">Language</Label><Input id="catalog-lang" type="select" required value={item.lang?.id || ''}
                onChange={e => setItem({...item, lang: {id: Number(e.target.value)}})}>
                <option value="">Select language</option>{(languages?.data || []).map(lang => <option key={lang.id} value={lang.id}>{lang.name}</option>)}
            </Input></FormGroup>}
            <FormGroup check className="mb-3"><Label check><Input type="checkbox" checked={!!item.active} onChange={e => setItem({...item, active: e.target.checked})}/> Active</Label></FormGroup>
            <Button type="submit" color="primary" disabled={busy}>Save</Button>{' '}<Button type="button" onClick={() => setItem(null)}>Cancel</Button>
        </Form>}
        <Table responsive className="mt-3"><thead><tr><th>ID</th><th>Name</th><th>{endpoint === '/typelanguage' ? 'Code' : 'Language'}</th><th>Active</th><th/></tr></thead>
            <tbody>{(page?.data || []).map(row => <tr key={row.id}><td>{row.id}</td><td>{row.name}</td><td>{row.code || row.lang?.name}</td><td>{row.active ? 'Yes' : 'No'}</td><td className="text-nowrap">
                <Button outline size="sm" title="Edit" aria-label="Edit" onClick={() => setItem(row)}><i className="fa fa-pen"/></Button>{' '}
                <Button outline color="danger" size="sm" title="Delete" aria-label="Delete" onClick={() => remove(row.id)}><i className="fa fa-trash"/></Button>
            </td></tr>)}</tbody>
        </Table>
    </Breadcrumb>;
}
