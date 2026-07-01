Feature: search Screen

  As a user
  I want to interact with the search screen
  So that I can accomplish my tasks
  Path: /car-search

  Background:
    Given User is on [search] page

  @high
  Scenario: Sample scenario for search
    When User click [element] button
    Then User see [result] text with {{success}}
