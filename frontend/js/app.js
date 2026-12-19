var app = angular.module('hospitalApp', ['ngRoute']);
app.config(function($routeProvider) {
    $routeProvider
    .when('/', {
        templateUrl: 'pages/home.html'
    })

    .when('/doctors', {
        templateUrl: 'pages/doctors.html'
    })

    .when('/appointment', {
        templateUrl: 'pages/appointment.html'
    })

    .when('/myappointments', {
        templateUrl: 'pages/myappointments.html'
    })

    .when('/contact', {
        templateUrl: 'pages/contact.html'
    })

    .otherwise({
        redirectTo: '/'
    });

});

app.factory('AppointmentService', function($http) {

    var API_URL = 'http://localhost:5000/api/appointments';

    return {

        addAppointment: function(data) {
            return $http.post(API_URL, data);
        },

        getAppointments: function() {
            return $http.get(API_URL);
        },

        deleteAppointment: function(id) {
            return $http.delete(API_URL + '/' + id);
        }

    };

});

app.controller('AppointmentController', function($scope, AppointmentService) {

    $scope.appointment = {};

    $scope.appointments = [];

    $scope.bookAppointment = function() {
        var appointment = angular.copy($scope.appointment);
        var date = appointment.date;
        var time = appointment.time;

        if (date instanceof Date) {
            appointment.date = [
                date.getFullYear(),
                String(date.getMonth() + 1).padStart(2, '0'),
                String(date.getDate()).padStart(2, '0')
            ].join('-');
        }

        if (time instanceof Date) {
            appointment.time = [
                String(time.getHours()).padStart(2, '0'),
                String(time.getMinutes()).padStart(2, '0')
            ].join(':');
        }

        AppointmentService.addAppointment(appointment)

        .then(function(response) {

            $scope.message = "Appointment Booked Successfully!";

            $scope.appointment = {};

        })

        .catch(function(error) {

            $scope.message = error.data && error.data.message
                ? "Booking failed: " + error.data.message
                : "Unable to book appointment. Please check the server connection and try again.";

            console.log(error);

        });

    };

    $scope.loadAppointments = function() {

        AppointmentService.getAppointments()

        .then(function(response) {

            $scope.appointments = response.data;

        })

        .catch(function(error) {

            console.log(error);

        });

    };

    $scope.cancelAppointment = function(id) {

        AppointmentService.deleteAppointment(id)

        .then(function() {

            $scope.loadAppointments();

        });

    };

});