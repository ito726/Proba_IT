import './Profile.css'

export default function ProfilePage(id){

    return (
        <div className ='profile-container'>
            <div className='user-info'>
                <div className='text-wrapper'>
                    <div className='username-wrapper'>
                        name
                    </div>
                    <div className='subs-wrapper'>
                        subs: 3244244
                    </div>
                </div>
            </div>

            <div className='buttons-edit'>
                <div className='button-edit'>Create post</div>
                <div className='vlogs-title'>My Vlogs</div>
                <div className='button-edit'>Filter</div>
            </div>

            <div className='vlogs-wrapper'>
            <div className='vlog-wrapper' id='a1'></div>
                <div className='vlog-wrapper' id='a2'>
                </div>
            </div>
        </div>
    )
}