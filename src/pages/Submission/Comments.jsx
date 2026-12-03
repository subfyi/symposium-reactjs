import {useState} from 'react';
import {useAuth, useFetch} from 'react-admin-base';
import {LoadingButton} from 'react-admin-base-bootstrap';
import {Alert, Button, Form, FormGroup, Input, Label} from 'reactstrap';
import {useUser} from '../../providers/UserProvider';

export default function Comments({id}) {
    const [api] = useAuth();
    const user = useUser();
    const [comments, , loadError, reload] = useFetch(`/submission/${id}/comments`);
    const [body, setBody] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState(null);
    const [editing, setEditing] = useState(null);
    async function send(event) {
        event.preventDefault(); setBusy(true); setError(null);
        try {
            if (editing) await api.tokenized.patch(`/submission/${id}/comments/${editing}`, {isicerik: body});
            else await api.tokenized.post(`/submission/${id}/comments`, {isicerik: body});
            setEditing(null); setBody(''); reload();
        }
        catch (e) { setError(e.message); } finally { setBusy(false); }
    }
    async function remove(commentId) {
        if (!window.confirm('Delete this comment?')) return;
        try { await api.tokenized.delete(`/submission/${id}/comments/${commentId}`); reload(); }
        catch (e) { setError(e.message); }
    }
    return <section className="mt-4">
        <h2 className="h3">Questions &amp; Answers</h2>
        {(error || loadError) && <Alert color="danger">{error || loadError.message}</Alert>}
        {(comments || []).map(comment => <article key={comment.id} className="border-bottom py-3">
            <div className="d-flex flex-wrap justify-content-between gap-2">
                <strong>{[comment.user?.name, comment.user?.surname].filter(Boolean).join(' ')}</strong>
                <time className="text-secondary">{new Date(comment.created_at).toLocaleString()}</time>
            </div>
            <p className="mb-0 mt-2" style={{whiteSpace: 'pre-wrap', overflowWrap: 'anywhere'}}>{comment.isicerik}</p>
            {(user.role >= 8 || comment.user?.id === user.id) && <div className="d-flex gap-2 mt-2">
                <Button type="button" size="sm" outline title="Edit comment" aria-label="Edit comment" onClick={() => {setEditing(comment.id); setBody(comment.isicerik);}}><i className="fa fa-pen"/></Button>
                <Button type="button" size="sm" outline color="danger" title="Delete comment" aria-label="Delete comment" onClick={() => remove(comment.id)}><i className="fa fa-trash"/></Button>
            </div>}
        </article>)}
        <Form onSubmit={send} className="mt-3">
            <FormGroup><Label htmlFor="submission-comment">Comment</Label>
                <Input id="submission-comment" type="textarea" rows={4} required maxLength={10000} disabled={busy}
                    value={body} onChange={e => setBody(e.target.value)}/></FormGroup>
            <LoadingButton type="submit" loading={busy} color="primary">{editing ? 'Save Comment' : 'Send Comment'}</LoadingButton>
            {editing && <Button type="button" className="ms-2" onClick={() => {setEditing(null); setBody('');}}>Cancel</Button>}
        </Form>
    </section>;
}
