import {useCallback, useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {SyncLoader} from 'react-spinners';
import {useSpinDelay} from 'spin-delay';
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

    const showSpinner = useSpinDelay(contactsState.isPending, {
        delay: 200,
        minDuration: 200,
    });

    return (
        <div className="list">
            <SyncLoader
                size={10}
                color="#6e6e6e"
                speedMultiplier={0.75}
                loading={showSpinner}
                className="spinner"
            />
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
        </div>
    );
}

export default ContactList;
