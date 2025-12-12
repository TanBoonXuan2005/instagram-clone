import { useState, useContext } from 'react';
import { Modal, Button, Form, Col, Image, Row } from 'react-bootstrap';
import { ProfileContext } from '../App';
import { useDispatch } from 'react-redux';
import { createPost } from '../features/posts/postsSlice';

export default function AddPostModal({ show, handleClose }) {
    const {image, name} = useContext(ProfileContext);
    const dispatch = useDispatch();

    const [description, setDescription] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [invalidUrl, setInvalidUrl] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (imageUrl) {
            dispatch(createPost({ image: imageUrl, description }));
            setImageUrl('');
            setDescription('');
            handleClose();
        } else {
            setInvalidUrl(true);
        }
    };
    
    const handleImageError = () => {
        setInvalidUrl(true);
    };

    const handleImageLoad = () => {
        setInvalidUrl(false);
    };  

    return (
        <Modal show={show} onHide={handleClose} size='lg'>
            <Modal.Header>
                <Modal.Title>Create New Post</Modal.Title>
            </Modal.Header>
            <Form onSubmit={handleSubmit}>
                <Modal.Body>
                    <Row>
                        <Col md={7} style={{margin: `0px`}}>
                            <Image
                                src={imageUrl || 'https://sig1.co/img-placeholder-1'}
                                alt='uploaded content'
                                onError={handleImageError}
                                onLoad={handleImageLoad}
                                style={{width:'100%'}}
                            />
                        </Col>
                        <Col sm={5}>
                            <Image
                                src={image}
                                roundedCircle
                                style={{ width: '32px' }}
                                alt='uploader'
                            /> 
                            <span className='ms-3'>{name}</span>
                            <Form.Control
                                value={imageUrl}
                                onChange={(e) => setImageUrl(e.target.value)}
                                className='my-3'
                                placeholder='Add image url'
                            /> 
                            {invalidUrl && (
                                <div className='text-danger'>
                                    Invalid URL or failed to load image
                                </div>
                            )}
                            <Form.Control
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                as="textarea"
                                rows={3}
                                placeholder="Write a caption..."
                                className='my-3'
                            />
                            <Button type='submit' style={{width: '100%'}}>
                                Share
                            </Button>
                        </Col>
                    </Row>
                </Modal.Body>
            </Form>
        </Modal>
    );
}
