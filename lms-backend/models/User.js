import mongose from 'mongoose';
import bcrypt from 'bcrypt';

const userSchema = new mongose.Schema({
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\w+([.-]?\w+)@\w+([.-]?\w+)(\.\w{2,3})+$/, "Please enter a valid email"]
    },
    password: {
        unique : true,
        type: String,
        required: [true, "Password is required"],
        minlength: [6, "Password must be at least 8 characters long"],
        select:false // you can't include password in queries by default
    },

    //option
    googleId:{
        type: string,
        unique: true,
        sparse: true  // Allow undefine values
    },

    //profile information
    firstName:{
        type: String,
        required: [true, "First name is required"],
        trim: true,
        maxlength: [50, "First name cannot exceed 50 characters"]
    },
    lastName:{
        type: String,
        required: [true, "Last name is required"],
        trim: true,
        maxlength: [50, "Last name cannot exceed 50 characters"]
    },
    avatar:{
        type: String,
        default: null
    },

    role: {
        type: String,
        enum: ['student', 'teacher'],
        required: [true, "Role is required"]
    },

    isActive:{
        type: Boolean,
        default: true
    },
    emailVerified:{
        type: Boolean,
        default: false
    },



},{
    timestamps: true,
    toJSON: {virtuals: true},
    toObject: {virtuals: true}

});

userSchema.virtual('fullName').get(function(){
    return ${this.firstName} ${this.lastName};
});

userSchema.index({email: 1}); // Create index on email field for faster queries
userSchema.index({role:1}); 

userSchema.pre('save', async function(next){
    if(!this.isModified('password')) return next(); // Only hash password if it has been modified
    try{
        const salt = await bcrypt.genSalt(12);
        this.password = await bcrypt.hash(this.password, salt);
        next();


    } catch (error) {
        next(error);
    }

});

userSchema.methods.comparePassword = async function(candidatePassword){
    return await bcrypt.compare(candidatePassword, this.password)
};

userSchema.methods.toSafeObject = function(){
    return{
        id:this.id,
        email: this.email,
        firstName: this.firstName,
        lastName: this.lastName,
        fullName: this.fullName,
        avatar: this.avatar,
        role: this.role,
        isActive: this.isActive,
        emailVerified: this.emailVerified,
        createdAt: this.createdAt,
        updateAt: this.updatedAt
    };
};

userSchema.statics.findByEmail = function(email){
    return this.findOne({email: email.toLowerCase()});
};

const User = mongose.model('User', userSchema);

export default User;