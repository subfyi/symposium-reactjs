import {useAuth, useFetch} from 'react-admin-base';
import {Breadcrumb} from 'react-admin-base-tabler';
import {Alert, Button} from 'reactstrap';
import {Link} from 'react-router-dom';
import {useState} from 'react';

export default function Notifications() {
    const [api] = useAuth();
    const [index, setIndex] = useState(1);
    const [actionError, setActionError] = useState(null);
    const [page, loading, error, reload] = useFetch(`/notification?itemPerPage=100&page=${index}`);
    async function markRead(id) {
        try { await api.tokenized.patch(`/notification/${id}/read`); setActionError(null); reload(); }
        catch (e) { setActionError(e.message); }
    }
    return <Breadcrumb title="Notifications" data={[{href: '/notifications', name: 'Notifications'}]}>
        {(error || actionError) && <Alert color="danger">{actionError || error.message}</Alert>}
        {!loading && !error && page?.itemCount === 0 && <p className="text-secondary">No notifications.</p>}
        {(page?.data || []).map(row => <article key={row.id} className="border-bottom py-3">
            <div className="d-flex flex-wrap gap-2 justify-content-between">
                <Link to={`/submission/${row.article_id}/edit`} className={row.read_at ? '' : 'fw-bold'}>{row.subject}</Link>
                <time className="text-secondary">{new Date(row.created_at).toLocaleString()}</time>
            </div>
            <p style={{whiteSpace: 'pre-wrap', overflowWrap: 'anywhere'}}>{row.body}</p>
            {!row.read_at && <Button size="sm" outline color="primary" onClick={() => markRead(row.id)}>Mark Read</Button>}
        </article>)}
        {page?.pageCount > 1 && <div className="d-flex align-items-center gap-2 mt-3">
            <Button outline disabled={index <= 1 || loading} aria-label="Previous page" title="Previous page" onClick={() => setIndex(index - 1)}><i className="fa fa-chevron-left"/></Button>
            <span>{index} / {page.pageCount}</span>
            <Button outline disabled={index >= page.pageCount || loading} aria-label="Next page" title="Next page" onClick={() => setIndex(index + 1)}><i className="fa fa-chevron-right"/></Button>
        </div>}
    </Breadcrumb>;
}
