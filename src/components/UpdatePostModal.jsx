import { useContext, useState, useEffect } from "react";
import { Row, Col, Image, Modal, Button, Form } from 'react-bootstrap';
import { ProfileContext } from "../App";
import { useDispatch, useSelector } from "react-redux";
import { updatePost } from "../features/posts/postsSlice";

export default function UpdatePostModal({ show, handleClose, postId }) {
    const {image, name} = useContext(ProfileContext);
    const dispatch = useDispatch();
    const post = useSelector((state) => state.posts.find((p) => p.id === postId));
    const [description, setDescription] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [invalidUrl, setInvalidUrl] = useState(false);

    useEffect(() => {
        if (post) {
            setDescription(post.description);
            setImageUrl(post.image);
        }
    }, [post]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (imageUrl) {
            dispatch(updatePost({
                id: postId, 
                image: imageUrl, 
                description,
            }));
            setImageUrl('');
            setDescription('');
            handleClose();
        } else {
            setInvalidUrl(true);
        }
    };

    const handleImageError = () => {
        setInvalidUrl(true);
    }

    const handleImageLoad = () => {
        setInvalidUrl(false);
    }

    return (
        <Modal show={show} onHide={handleClose} size='lg'>
            <Modal.Header>
                <Modal.Title>Edit Post</Modal.Title>
            </Modal.Header>
            <Form onSubmit={handleSubmit}>
                <Modal.Body>
                    <Row>
                        <Col md={7} style={{margin: `0px`}}>
                            <Image
                                src={imageUrl || 'https://sig1.co/img-placeholder-1'}
                                alt='uploaded content'
                                style={{width:'100%'}}
                                onError={handleImageError}
                                onLoad={handleImageLoad}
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
    )
}

