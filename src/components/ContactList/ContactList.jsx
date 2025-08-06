import {useCallback, useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import ListItem from '../ListItem/ListItem';
import {
    deleteContactAction,
    getContactsAction,
} from '../../store/actions/contactActions';
import './ContactList.css';

function ContactList() {
    const dispatch = useDispatch();
    const contactsState = useSelector(state => state.contactsState);
    const currentContactId = useSelector(state => state.currentContactId);

    useEffect(() => {
        dispatch(getContactsAction());
    }, [dispatch]);

    const deleteListContact = useCallback(
        id => dispatch(deleteContactAction(id)),
        [dispatch]
    );

    return (
        <div className="scroll-box">
            <ul>
                {contactsState.contacts.map(contact => (
                    <ListItem
                        selected={currentContactId === contact.id}
                        contact={contact}
                        key={contact.id}
                        deleteContact={deleteListContact}
                    />
                ))}
            </ul>
        </div>
    );
}

export default ContactList;
