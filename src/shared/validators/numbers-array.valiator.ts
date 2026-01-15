import { registerDecorator, ValidationOptions } from "class-validator";

export function IsNumbersArray(property?: string, validationOptions?: ValidationOptions) {
    return function (object: Object, propertyName: string) {
        registerDecorator({
            name: 'IsNumbersArray',
            target: object.constructor,
            propertyName: propertyName,
            constraints: [property],
            options: validationOptions,
            validator: {
                validate(value: any) {
                    return !value?.filter(val => isNaN(+val))?.length
                },
            },
        });
    };
}

export function IsStringsArray(property?: string, validationOptions?: ValidationOptions) {
    return function (object: Object, propertyName: string) {
        registerDecorator({
            name: 'IsStringsArray',
            target: object.constructor,
            propertyName: propertyName,
            constraints: [property],
            options: validationOptions,
            validator: {
                validate(value: any) {
                    return Array.isArray(value) && value?.every(val => typeof val === 'string');
                },
            },
        });
    };
}

export function IsStringNumbersArray(property?: string, validationOptions?: ValidationOptions) {
    return function (object: Object, propertyName: string) {
        registerDecorator({
            name: 'IsStringNumbersArray',
            target: object.constructor,
            propertyName: propertyName,
            constraints: [property],
            options: validationOptions,
            validator: {
                validate(value: any) {
                    return Array.isArray(value) && value?.every(val => typeof val === 'string' && !isNaN(+val));
                },
            },
        });
    };
}